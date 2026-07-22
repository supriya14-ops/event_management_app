from rest_framework import status, generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from django.db.models import Sum, Count

from .models import (
    Event, Facility, Package, GalleryImage, PastEvent,
    Booking, Payment, Testimonial, Review, ContactMessage,
    Notification, Wishlist
)
from .serializers import (
    UserRegisterSerializer, UserSerializer, EventListSerializer,
    EventDetailSerializer, FacilitySerializer, PackageSerializer,
    GalleryImageSerializer, PastEventSerializer, BookingSerializer,
    PaymentSerializer, TestimonialSerializer, ReviewSerializer,
    ContactMessageSerializer, NotificationSerializer, WishlistSerializer
)

User = get_user_model()

# Custom Token Serializer to include user details in JWT response
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        user_serializer = UserSerializer(self.user)
        data['user'] = user_serializer.data
        return data

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = UserRegisterSerializer

class ProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user

class EventListView(generics.ListCreateAPIView):
    queryset = Event.objects.all().order_by('-created_at')
    permission_classes = [permissions.AllowAny]
    serializer_class = EventListSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        popular = self.request.query_params.get('popular')
        if category:
            qs = qs.filter(category_type__iexact=category)
        if search:
            qs = qs.filter(title__icontains=search) | qs.filter(short_description__icontains=search)
        if popular == 'true':
            qs = qs.filter(is_popular=True)
        return qs

class EventDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Event.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = EventDetailSerializer
    lookup_field = 'id'

class FacilityListView(generics.ListCreateAPIView):
    queryset = Facility.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = FacilitySerializer

    def get_queryset(self):
        event_id = self.request.query_params.get('event_id')
        if event_id:
            return Facility.objects.filter(event_id=event_id)
        return Facility.objects.all()

class PackageListView(generics.ListCreateAPIView):
    queryset = Package.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = PackageSerializer

    def get_queryset(self):
        event_id = self.request.query_params.get('event_id')
        if event_id:
            return Package.objects.filter(event_id=event_id)
        return Package.objects.all()

class GalleryListView(generics.ListCreateAPIView):
    queryset = GalleryImage.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = GalleryImageSerializer

    def get_queryset(self):
        category = self.request.query_params.get('category')
        if category and category != 'All':
            return GalleryImage.objects.filter(category__iexact=category)
        return GalleryImage.objects.all()

class PastEventListView(generics.ListAPIView):
    queryset = PastEvent.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = PastEventSerializer

class BookingCreateView(generics.CreateAPIView):
    queryset = Booking.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = BookingSerializer

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        booking = serializer.save(user=user)
        if user:
            Notification.objects.create(
                user=user,
                title="Booking Received",
                message=f"Your booking #{booking.booking_id} for {booking.event.title} has been successfully created."
            )

class UserBookingsView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = BookingSerializer

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user).order_by('-created_at')

class BookingDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Booking.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = BookingSerializer
    lookup_field = 'booking_id'

class PaymentCreateView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        booking_id = request.data.get('booking_id')
        payment_method = request.data.get('payment_method')
        amount = request.data.get('amount')

        try:
            booking = Booking.objects.get(booking_id=booking_id)
        except Booking.DoesNotExist:
            return Response({"error": "Booking not found"}, status=status.HTTP_404_NOT_FOUND)

        import uuid
        pay_id = f"PAY-{uuid.uuid4().hex[:10].upper()}"
        payment, created = Payment.objects.update_or_create(
            booking=booking,
            defaults={
                'payment_id': pay_id,
                'payment_method': payment_method,
                'amount': amount,
                'payment_status': 'Success'
            }
        )
        booking.status = 'Confirmed'
        booking.save()

        if booking.user:
            Notification.objects.create(
                user=booking.user,
                title="Payment Successful",
                message=f"Payment #{pay_id} of ₹{amount} for booking {booking.booking_id} was successful!"
            )

        return Response(PaymentSerializer(payment).data, status=status.HTTP_201_CREATED)

class TestimonialListView(generics.ListCreateAPIView):
    queryset = Testimonial.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = TestimonialSerializer

class ReviewCreateView(generics.CreateAPIView):
    queryset = Review.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = ReviewSerializer

class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = ContactMessageSerializer

class WishlistView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = WishlistSerializer

    def get_queryset(self):
        return Wishlist.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class WishlistDeleteView(generics.DestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = WishlistSerializer
    lookup_field = 'event_id'

    def get_queryset(self):
        return Wishlist.objects.filter(user=self.request.user)

class NotificationListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = NotificationSerializer

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user).order_by('-created_at')

class AdminDashboardStatsView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        total_users = User.objects.count()
        total_events = Event.objects.count()
        total_bookings = Booking.objects.count()
        confirmed_bookings = Booking.objects.filter(status='Confirmed').count()
        pending_bookings = Booking.objects.filter(status='Pending').count()
        total_revenue = Payment.objects.filter(payment_status='Success').aggregate(total=Sum('amount'))['total'] or 0
        contact_messages = ContactMessage.objects.filter(is_read=False).count()

        recent_bookings = BookingSerializer(Booking.objects.all().order_by('-created_at')[:10], many=True).data
        recent_contacts = ContactMessageSerializer(ContactMessage.objects.all().order_by('-created_at')[:10], many=True).data

        return Response({
            'total_users': total_users,
            'total_events': total_events,
            'total_bookings': total_bookings,
            'confirmed_bookings': confirmed_bookings,
            'pending_bookings': pending_bookings,
            'total_revenue': float(total_revenue),
            'unread_messages': contact_messages,
            'recent_bookings': recent_bookings,
            'recent_contacts': recent_contacts
        })
