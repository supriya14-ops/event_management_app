import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager

class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('The Email field must be set')
        email = self.normalize_email(email)
        user = self.model(email=email, username=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_admin', True)
        return self.create_user(email, password, **extra_fields)

class User(AbstractUser):
    username = models.CharField(max_length=150, unique=True, blank=True, null=True)
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20, blank=True, null=True)
    is_admin = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['full_name']

    def __str__(self):
        return f"{self.full_name} ({self.email})"

class Event(models.Model):
    CATEGORY_CHOICES = [
        ('Birthday Party', 'Birthday Party'),
        ('Wedding', 'Wedding'),
        ('Engagement', 'Engagement'),
        ('Baby Shower', 'Baby Shower'),
        ('House Warming', 'House Warming'),
        ('Corporate Event', 'Corporate Event'),
        ('Anniversary', 'Anniversary'),
        ('College Fest', 'College Fest'),
    ]

    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)
    category_type = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    banner_image = models.URLField(max_length=500)
    short_description = models.TextField()
    full_description = models.TextField()
    starting_price = models.DecimalField(max_digits=10, decimal_places=2)
    is_popular = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Facility(models.Model):
    event = models.ForeignKey(Event, related_name='facilities', on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    icon = models.CharField(max_length=50, help_text="Lucide icon name or CSS icon")
    image = models.URLField(max_length=500)
    description = models.TextField()

    def __str__(self):
        return f"{self.event.title} - {self.name}"

class Package(models.Model):
    PACKAGE_TIERS = [
        ('Silver', 'Silver Package'),
        ('Gold', 'Gold Package'),
        ('Platinum', 'Platinum Package'),
    ]
    event = models.ForeignKey(Event, related_name='packages', on_delete=models.CASCADE)
    package_type = models.CharField(max_length=20, choices=PACKAGE_TIERS)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    decoration_details = models.CharField(max_length=255)
    food_details = models.CharField(max_length=255)
    photography_details = models.CharField(max_length=255)
    videography_details = models.CharField(max_length=255)
    music_details = models.CharField(max_length=255)
    return_gifts_details = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.event.title} - {self.package_type}"

class GalleryImage(models.Model):
    event = models.ForeignKey(Event, related_name='gallery_images', on_delete=models.CASCADE, null=True, blank=True)
    category = models.CharField(max_length=50)
    image_url = models.URLField(max_length=500)
    caption = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.category} - {self.caption}"

class PastEvent(models.Model):
    title = models.CharField(max_length=150)
    location = models.CharField(max_length=150)
    date = models.CharField(max_length=50)
    client_name = models.CharField(max_length=100)
    before_image = models.URLField(max_length=500)
    after_image = models.URLField(max_length=500)
    review_text = models.TextField()

    def __str__(self):
        return self.title

class Booking(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Confirmed', 'Confirmed'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled'),
    ]

    booking_id = models.CharField(max_length=50, unique=True, editable=False)
    user = models.ForeignKey(User, related_name='bookings', on_delete=models.SET_NULL, null=True, blank=True)
    event = models.ForeignKey(Event, on_delete=models.CASCADE)
    package = models.ForeignKey(Package, on_delete=models.SET_NULL, null=True, blank=True)
    customer_name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    address = models.TextField()
    venue = models.CharField(max_length=200)
    event_date = models.DateField()
    event_time = models.CharField(max_length=50)
    expected_guests = models.IntegerField()
    budget = models.DecimalField(max_digits=12, decimal_places=2)
    special_requirements = models.TextField(blank=True, null=True)
    inspiration_image = models.URLField(max_length=500, blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.booking_id:
            self.booking_id = f"EVT-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.booking_id} - {self.customer_name}"

class Payment(models.Model):
    METHOD_CHOICES = [
        ('UPI', 'UPI Payment'),
        ('Credit Card', 'Credit Card'),
        ('Debit Card', 'Debit Card'),
        ('Net Banking', 'Net Banking'),
        ('Cash on Event', 'Cash on Event'),
    ]
    STATUS_CHOICES = [
        ('Success', 'Success'),
        ('Pending', 'Pending'),
        ('Failed', 'Failed'),
    ]

    booking = models.OneToOneField(Booking, related_name='payment', on_delete=models.CASCADE)
    payment_id = models.CharField(max_length=50, unique=True)
    payment_method = models.CharField(max_length=30, choices=METHOD_CHOICES)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    transaction_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Pay #{self.payment_id} - {self.payment_status}"

class Testimonial(models.Model):
    client_name = models.CharField(max_length=100)
    photo = models.URLField(max_length=500)
    rating = models.IntegerField(default=5)
    feedback = models.TextField()
    event_type = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.client_name} ({self.rating} stars)"

class Review(models.Model):
    event = models.ForeignKey(Event, related_name='reviews', on_delete=models.CASCADE)
    user_name = models.CharField(max_length=100)
    rating = models.IntegerField(default=5)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Review for {self.event.title} by {self.user_name}"

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Contact from {self.name} - {self.subject}"

class Notification(models.Model):
    user = models.ForeignKey(User, related_name='notifications', on_delete=models.CASCADE)
    title = models.CharField(max_length=150)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Notification for {self.user.email}: {self.title}"

class Wishlist(models.Model):
    user = models.ForeignKey(User, related_name='wishlist', on_delete=models.CASCADE)
    event = models.ForeignKey(Event, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'event')

    def __str__(self):
        return f"{self.user.email} - {self.event.title}"
