from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    RegisterView, CustomTokenObtainPairView, ProfileView,
    EventListView, EventDetailView, FacilityListView, PackageListView,
    GalleryListView, PastEventListView, BookingCreateView, UserBookingsView,
    BookingDetailView, PaymentCreateView, TestimonialListView, ReviewCreateView,
    ContactMessageCreateView, WishlistView, WishlistDeleteView, NotificationListView,
    AdminDashboardStatsView
)

urlpatterns = [
    # Auth
    path('auth/register/', RegisterView.as_view(), name='auth_register'),
    path('auth/login/', CustomTokenObtainPairView.as_view(), name='auth_login'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/profile/', ProfileView.as_view(), name='auth_profile'),

    # Events & Catalog
    path('events/', EventListView.as_view(), name='events_list'),
    path('events/<int:id>/', EventDetailView.as_view(), name='event_detail'),
    path('facilities/', FacilityListView.as_view(), name='facilities_list'),
    path('packages/', PackageListView.as_view(), name='packages_list'),
    path('gallery/', GalleryListView.as_view(), name='gallery_list'),
    path('past-events/', PastEventListView.as_view(), name='past_events_list'),
    path('testimonials/', TestimonialListView.as_view(), name='testimonials_list'),

    # User Actions & Bookings
    path('bookings/', BookingCreateView.as_view(), name='booking_create'),
    path('bookings/my/', UserBookingsView.as_view(), name='user_bookings'),
    path('bookings/<str:booking_id>/', BookingDetailView.as_view(), name='booking_detail'),
    path('payments/', PaymentCreateView.as_view(), name='payment_create'),
    path('reviews/', ReviewCreateView.as_view(), name='review_create'),
    path('contact/', ContactMessageCreateView.as_view(), name='contact_create'),
    path('wishlist/', WishlistView.as_view(), name='wishlist_list'),
    path('wishlist/<int:event_id>/', WishlistDeleteView.as_view(), name='wishlist_delete'),
    path('notifications/', NotificationListView.as_view(), name='notifications_list'),

    # Admin Dashboard Analytics
    path('admin/stats/', AdminDashboardStatsView.as_view(), name='admin_stats'),
]
