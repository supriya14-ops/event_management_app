import random
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from api.models import (
    Event, Facility, Package, GalleryImage, PastEvent,
    Booking, Payment, Testimonial, Review, ContactMessage
)

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds database with realistic initial data for Event Management Platform'

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS("Starting database seeding..."))

        # Create Admin and Test User
        admin_user, _ = User.objects.get_or_create(
            email='admin@eventcraft.com',
            defaults={
                'username': 'admin@eventcraft.com',
                'full_name': 'Admin Manager',
                'phone': '+91 9876543210',
                'is_staff': True,
                'is_superuser': True,
                'is_admin': True,
            }
        )
        admin_user.set_password('admin123')
        admin_user.save()

        test_user, _ = User.objects.get_or_create(
            email='john@example.com',
            defaults={
                'username': 'john@example.com',
                'full_name': 'John Doe',
                'phone': '+91 9876500000',
            }
        )
        test_user.set_password('user123')
        test_user.save()

        # Image URLs mapping for events
        EVENT_IMAGES = {
            'Birthday Party': 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
            'Wedding': 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
            'Engagement': 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
            'Baby Shower': 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
            'House Warming': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
            'Corporate Event': 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
            'Anniversary': 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
            'College Fest': 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
        }

        # 8 Core Events Data
        EVENTS_DATA = [
            {
                'title': 'Magical Birthday Celebration',
                'category_type': 'Birthday Party',
                'starting_price': 15000.00,
                'short_description': 'Unforgettable theme birthdays for kids, teens, and adults with custom decor, entertainment & live counters.',
                'full_description': 'Make your special day extraordinary! We handle everything from magical theme setups, superhero and princess backdrops, custom cake arrangements, balloon arches, magic shows, DJ music, return gifts, live cartoon mascots, and mouth-watering catering.'
            },
            {
                'title': 'Grand Royal Wedding',
                'category_type': 'Wedding',
                'starting_price': 150000.00,
                'short_description': 'Luxury end-to-end wedding planning with bespoke mandaps, gourmet catering, drone shoots & celebrity entries.',
                'full_description': 'Your dream fairytale wedding brought to life with royal mandap decoration, mesmerizing bridal & groom entries, 4K cinematography, multi-cuisine traditional and continental menus, bridal makeup, sangeet setups, and luxury car arrival.'
            },
            {
                'title': 'Elegant Engagement Ceremony',
                'category_type': 'Engagement',
                'starting_price': 35000.00,
                'short_description': 'Romantic ring ceremony setups with floral stages, ambient LED lighting, acoustic music & cocktail drinks.',
                'full_description': 'Celebrate your first step towards forever with sophisticated stage decor, ring platter arrangements, personalized photo backdrops, professional photography, gourmet appetizers, and sound system for speeches and music.'
            },
            {
                'title': 'Adorable Baby Shower',
                'category_type': 'Baby Shower',
                'starting_price': 20000.00,
                'short_description': 'Cute pastel balloon arrangements, fun guest games, themed cakes & custom photo booths.',
                'full_description': 'Welcome the newest family member with sweet baby-themed floral decor, gender-neutral or custom color themes, delicious dessert tables, interactive baby games, return gifts, and high-quality photography.'
            },
            {
                'title': 'Traditional House Warming (Griha Pravesh)',
                'category_type': 'House Warming',
                'starting_price': 25000.00,
                'short_description': 'Authentic traditional floral mandap setup, puja arrangements, satvik feast catering & guest hospitality.',
                'full_description': 'Bless your new sanctuary with sacred puja arrangements, marigold & lotus flower decorations, traditional seating, brass oil lamp accents, auspicious music, and heartwarming satvik food catering for guests.'
            },
            {
                'title': 'Premier Corporate Gala & Summit',
                'category_type': 'Corporate Event',
                'starting_price': 50000.00,
                'short_description': 'High-impact corporate summits, award nights, product launches with full AV setup, branding & VIP hospitality.',
                'full_description': 'Host seamless business conferences, summits, and annual award galas with state-of-the-art LED screen walls, acoustic audio systems, high-speed WiFi, custom branded backdrops, coffee counters, and corporate catering.'
            },
            {
                'title': 'Romantic Golden Anniversary',
                'category_type': 'Anniversary',
                'starting_price': 30000.00,
                'short_description': 'Candle-light dining setups, romantic flower tunnels, retrospective video slideshows & live violinists.',
                'full_description': 'Re-ignite the magic of years spent together with intimate candlelit dinner tables, fairy light canopy setups, customized anniversary cakes, nostalgic photo galleries, live acoustic music, and return gifts.'
            },
            {
                'title': 'Mega College Fest & Concert',
                'category_type': 'College Fest',
                'starting_price': 80000.00,
                'short_description': 'High-octane campus festivals featuring DJ nights, concert stages, food stalls, security & dynamic laser lighting.',
                'full_description': 'Turn your campus event into a national sensation with massive concert truss stages, high-wattage sound rigs, dynamic moving-head lights, security management, celebrity anchors, multi-cuisine food stalls, and crowd management.'
            },
        ]

        # Facilities dictionary per category
        FACILITIES_MAPPING = {
            'Birthday Party': [
                'Balloon Decoration', 'Theme Decoration', 'Cartoon Theme Decoration', 'Princess Theme',
                'Superhero Theme', 'Stage Decoration', 'Cake Arrangement', 'Photography', 'Videography',
                'DJ Music', 'Magic Show', 'Games', 'Return Gifts', 'Food Catering', 'Snacks Counter',
                'Chocolate Fountain', 'Welcome Board', 'LED Lighting', 'Flower Decoration', 'Sound System',
                'Kids Play Area', 'Generator Backup', 'Cleaning', 'Parking', 'Security',
                'Invitation Card Design', 'Photo Booth', 'Live Cartoon Character', 'Face Painting', 'Candy Counter'
            ],
            'Wedding': [
                'Mandap Decoration', 'Luxury Stage Decoration', 'Bridal Entry', 'Groom Entry',
                'Flower Decoration', 'Photography', 'Cinematography', 'Drone Shoot', 'Live Streaming',
                'Food Catering', 'Traditional Menu', 'Continental Menu', 'Welcome Drinks', 'Luxury Seating',
                'Wedding Cake', 'Makeup Artist', 'Mehendi Setup', 'Haldi Setup', 'Sangeet Setup',
                'Reception Decoration', 'Luxury Lighting', 'LED Wall', 'Sound System', 'Live Orchestra',
                'DJ', 'Anchor', 'Luxury Car', 'Accommodation', 'Guest Management', 'Invitation Cards', 'Return Gifts'
            ],
            'Engagement': [
                'Stage Decoration', 'Ring Ceremony Decoration', 'Photography', 'Videography',
                'Food', 'DJ', 'Cake', 'LED Lights', 'Flower Decoration', 'Welcome Drinks'
            ],
            'Baby Shower': [
                'Baby Theme Decoration', 'Balloon Decoration', 'Photography', 'Cake', 'Food',
                'Return Gifts', 'Games', 'Flower Decoration', 'Music', 'Photo Booth'
            ],
            'House Warming': [
                'Traditional Decoration', 'Flower Decoration', 'Puja Setup', 'Photography',
                'Food Catering', 'Lighting', 'Sound', 'Guest Seating'
            ],
            'Corporate Event': [
                'Conference Hall', 'Projector', 'LED Screen', 'Branding', 'Registration Desk',
                'Photography', 'Videography', 'WiFi', 'Food', 'Tea', 'Coffee', 'Certificates',
                'Anchor', 'Live Streaming', 'Sound System'
            ],
            'Anniversary': [
                'Romantic Decoration', 'Photography', 'Videography', 'Cake', 'Candle Light Dinner',
                'Flower Decoration', 'Music', 'Food', 'Return Gifts'
            ],
            'College Fest': [
                'Stage Setup', 'DJ', 'Live Music', 'Dance Floor', 'Photography', 'Videography',
                'Food Stalls', 'Anchor', 'LED Screen', 'Lighting', 'Security', 'Volunteer Management'
            ]
        }

        # Seed Events, Facilities & Packages
        for item in EVENTS_DATA:
            cat = item['category_type']
            event, created = Event.objects.get_or_create(
                slug=slugify(item['title']),
                defaults={
                    'title': item['title'],
                    'category_type': cat,
                    'starting_price': item['starting_price'],
                    'short_description': item['short_description'],
                    'full_description': item['full_description'],
                    'banner_image': EVENT_IMAGES.get(cat, 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'),
                    'is_popular': True
                }
            )

            # Create Facilities
            facilities_list = FACILITIES_MAPPING.get(cat, [])
            for f_name in facilities_list:
                Facility.objects.get_or_create(
                    event=event,
                    name=f_name,
                    defaults={
                        'icon': 'Sparkles',
                        'image': EVENT_IMAGES.get(cat),
                        'description': f'Premium {f_name} service tailored to make your {cat} flawless and memorable.'
                    }
                )

            # Create Packages (Silver, Gold, Platinum)
            base_price = float(item['starting_price'])
            Package.objects.get_or_create(
                event=event,
                package_type='Silver',
                defaults={
                    'price': base_price,
                    'decoration_details': 'Standard Ambient & Stage Floral Setup',
                    'food_details': 'Basic Buffet (3 Course Menu)',
                    'photography_details': '1 HD Photographer (Digital Copy)',
                    'videography_details': 'Highlights Video (10 mins)',
                    'music_details': 'Standard Audio Rigs & Playlist',
                    'return_gifts_details': 'Standard Customized Gift Boxes (50 pcs)'
                }
            )
            Package.objects.get_or_create(
                event=event,
                package_type='Gold',
                defaults={
                    'price': base_price * 1.8,
                    'decoration_details': 'Theme Stage Decor with LED Arches & Flower Tunnels',
                    'food_details': 'Deluxe Multi-Cuisine Buffet (5 Course Menu + Live Counter)',
                    'photography_details': '2 Senior Photographers + Photo Booth',
                    'videography_details': 'Cinematic Teaser + 4K Full Length Video',
                    'music_details': 'Professional Live DJ Setup with Fog Machine',
                    'return_gifts_details': 'Premium Keepsake Boxes (100 pcs)'
                }
            )
            Package.objects.get_or_create(
                event=event,
                package_type='Platinum',
                defaults={
                    'price': base_price * 3.0,
                    'decoration_details': 'Luxury Designer Setup, Drone Canopy & Custom Lighting',
                    'food_details': 'Royal VIP Catering with Continental & Traditional Gourmet Tables',
                    'photography_details': 'Master Photography Crew + Drone Coverage',
                    'videography_details': '4K Cinematic Film + Same Day Edit Teaser + Live Stream',
                    'music_details': 'Live Band Rigs, Celebrity DJ Rigs & Laser Lights',
                    'return_gifts_details': 'Luxury Customized Gift Hampers (200 pcs)'
                }
            )

        # Seed Gallery Images (20 per category)
        GALLERY_SAMPLES = [
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
        ]

        categories = list(FACILITIES_MAPPING.keys())
        for cat in categories:
            event_obj = Event.objects.filter(category_type=cat).first()
            for i in range(1, 21):
                img_url = GALLERY_SAMPLES[(i + len(cat)) % len(GALLERY_SAMPLES)]
                GalleryImage.objects.get_or_create(
                    category=cat,
                    caption=f"{cat} Setup Moment #{i}",
                    defaults={
                        'event': event_obj,
                        'image_url': img_url
                    }
                )

        # Seed Past Successful Events (Before / After)
        PAST_EVENTS_DATA = [
            {
                'title': 'Sharma Family Royal Wedding',
                'location': 'Grand Palace Resort, Jaipur',
                'date': '15 Nov 2025',
                'client_name': 'Rajesh Sharma',
                'before_image': 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80',
                'after_image': 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
                'review_text': 'EventCraft transformed an empty lawn into a fairy-tale palace in just 12 hours! Unbelievable execution and world-class catering.'
            },
            {
                'title': 'TechVision Global Summit',
                'location': 'Convention Center, Bengaluru',
                'date': '10 Jan 2026',
                'client_name': 'Anita Roy (VP Marketing)',
                'before_image': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
                'after_image': 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
                'review_text': 'Flawless AV setup, LED screen displays, and seamless registration desk. Our 1,200 international delegates were thrilled.'
            },
            {
                'title': 'Aarav 1st Birthday Carnival',
                'location': 'The Orchid Banquets, Mumbai',
                'date': '02 Feb 2026',
                'client_name': 'Pooja & Vikram Malhotra',
                'before_image': 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
                'after_image': 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
                'review_text': 'The superhero cartoon mascot and chocolate fountain were a huge hit with kids and adults alike!'
            }
        ]

        for pe in PAST_EVENTS_DATA:
            PastEvent.objects.get_or_create(
                title=pe['title'],
                defaults=pe
            )

        # Seed Testimonials
        TESTIMONIALS_DATA = [
            {
                'client_name': 'Rohan & Ananya',
                'photo': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                'rating': 5,
                'feedback': 'EventCraft made our dream wedding stress-free. From mandatory mandap details to live orchestration, everything was breathtaking!',
                'event_type': 'Wedding Event'
            },
            {
                'client_name': 'Dr. Meera Patel',
                'photo': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
                'rating': 5,
                'feedback': 'We booked the Platinum Package for our daughter’s baby shower. The pastel balloon decor and gift curation were top-notch.',
                'event_type': 'Baby Shower'
            },
            {
                'client_name': 'Vikramaditya Rao',
                'photo': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
                'rating': 5,
                'feedback': 'Managed our annual corporate fest of 2000+ attendees without a single hitch. Highly professional team!',
                'event_type': 'Corporate Event'
            }
        ]

        for t in TESTIMONIALS_DATA:
            Testimonial.objects.get_or_create(
                client_name=t['client_name'],
                defaults=t
            )

        # Seed initial sample booking and payment for verification
        first_event = Event.objects.first()
        first_pkg = Package.objects.filter(event=first_event).first()
        if first_event:
            booking, _ = Booking.objects.get_or_create(
                booking_id="EVT-2026-DEMO",
                defaults={
                    'user': test_user,
                    'event': first_event,
                    'package': first_pkg,
                    'customer_name': 'John Doe',
                    'email': 'john@example.com',
                    'phone': '+91 9876500000',
                    'address': '123 Park Avenue, MG Road, Bengaluru',
                    'venue': 'Royal Palace Lawns',
                    'event_date': '2026-08-15',
                    'event_time': '18:00',
                    'expected_guests': 250,
                    'budget': first_pkg.price if first_pkg else 25000.00,
                    'special_requirements': 'Require floral arch entrance and extra vegetarian food counter.',
                    'status': 'Confirmed'
                }
            )

            Payment.objects.get_or_create(
                booking=booking,
                defaults={
                    'payment_id': 'PAY-DEMO123456',
                    'payment_method': 'Credit Card',
                    'amount': booking.budget,
                    'payment_status': 'Success'
                }
            )

        self.stdout.write(self.style.SUCCESS("Database seeded successfully with events, facilities, packages, gallery images, testimonials, and past events!"))
