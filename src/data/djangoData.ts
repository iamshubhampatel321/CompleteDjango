export interface Subtopic {
  name: string;
  definition: string;
  code?: string;
  language?: string;
}

export interface Topic {
  title: string;
  subtopics: Subtopic[];
}

export interface Level {
  id: string;
  emoji: string;
  title: string;
  description: string;
  color: string;
  topics: Topic[];
}

export const djangoData: Level[] = [
  {
    id: 'level1',
    emoji: '🟢',
    title: 'LEVEL 1: Django Basics (Foundation)',
    description: 'Essential fundamentals to get started with Django',
    color: '#22c55e',
    topics: [
      {
        title: '1. Introduction to Django',
        subtopics: [
          {
            name: 'What Django is and why it exists',
            definition: 'Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. Built by experienced developers, it takes care of much of the hassle of web development, so you can focus on writing your app without needing to reinvent the wheel.',
          },
          {
            name: 'Django MVT architecture',
            definition: 'Django follows the Model-View-Template (MVT) pattern: Model (data layer), View (business logic), and Template (presentation layer). This separates concerns and makes code more maintainable.',
          },
          {
            name: 'Installing Django',
            definition: 'Django can be installed using pip, Python\'s package manager. It\'s recommended to use a virtual environment to isolate project dependencies.',
            code: `# Create virtual environment
python -m venv myenv

# Activate virtual environment (Windows)
myenv\\Scripts\\activate

# Activate virtual environment (Mac/Linux)
source myenv/bin/activate

# Install Django
pip install django`,
            language: 'bash'
          },
          {
            name: 'Creating a project',
            definition: 'A Django project is a collection of settings and configurations. Use django-admin to create a new project.',
            code: `# Create a new Django project
django-admin startproject myproject

# Project structure:
# myproject/
#     manage.py
#     myproject/
#         __init__.py
#         settings.py
#         urls.py
#         asgi.py
#         wsgi.py`,
            language: 'bash'
          },
          {
            name: 'Running development server',
            definition: 'Django comes with a lightweight development server for testing your application locally.',
            code: `# Navigate to project directory
cd myproject

# Run development server
python manage.py runserver

# Run on custom port
python manage.py runserver 8080

# Run on all interfaces
python manage.py runserver 0.0.0.0:8000`,
            language: 'bash'
          }
        ]
      },
      {
        title: '2. Django Apps',
        subtopics: [
          {
            name: 'Creating apps',
            definition: 'A Django app is a web application that does something. A project can contain multiple apps, and an app can be in multiple projects.',
            code: `# Create a new app
python manage.py startapp blog

# App structure:
# blog/
#     __init__.py
#     admin.py
#     apps.py
#     models.py
#     tests.py
#     views.py
#     migrations/
#         __init__.py`,
            language: 'bash'
          },
          {
            name: 'Registering apps',
            definition: 'After creating an app, you must register it in the INSTALLED_APPS list in settings.py to make Django aware of it.',
            code: `# myproject/settings.py

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'blog',  # Register your app here
]`
          }
        ]
      },
      {
        title: '3. URL Routing',
        subtopics: [
          {
            name: 'URL dispatcher & path()',
            definition: 'Django uses a URL dispatcher to map URL patterns to views. The path() function is used to define URL patterns.',
            code: `# myproject/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('blog/', include('blog.urls')),
]

# blog/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('post/<int:id>/', views.post_detail, name='post_detail'),
]`
          },
          {
            name: 'URL parameters',
            definition: 'URL patterns can capture values from the URL and pass them to views as arguments. Use angle brackets to define path converters.',
            code: `from django.urls import path
from . import views

urlpatterns = [
    # Captures integer parameter
    path('post/<int:pk>/', views.post_detail),
    
    # Captures string parameter (slug)
    path('category/<slug:slug>/', views.category),
    
    # Captures UUID
    path('user/<uuid:user_id>/', views.user_profile),
    
    # Multiple parameters
    path('archive/<int:year>/<int:month>/', views.archive),
]`
          },
          {
            name: 'Named URLs',
            definition: 'Named URLs allow you to refer to URL patterns by name instead of hardcoding URLs, making your code more maintainable.',
            code: `# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('posts/', views.post_list, name='post_list'),
    path('posts/<int:pk>/', views.post_detail, name='post_detail'),
]

# In views.py
from django.shortcuts import redirect

def some_view(request):
    return redirect('post_list')

# In templates
# <a href="{% url 'post_detail' pk=post.id %}">View Post</a>`
          }
        ]
      },
      {
        title: '4. Views',
        subtopics: [
          {
            name: 'Function-Based Views (FBV)',
            definition: 'Function-based views are Python functions that receive a web request and return a web response. They are simple and straightforward.',
            code: `# blog/views.py
from django.http import HttpResponse
from django.shortcuts import render

def index(request):
    return HttpResponse("Hello, Django!")

def post_list(request):
    context = {
        'posts': ['Post 1', 'Post 2', 'Post 3']
    }
    return render(request, 'blog/post_list.html', context)`
          },
          {
            name: 'HttpRequest and HttpResponse',
            definition: 'HttpRequest objects contain metadata about the request. HttpResponse objects are responsible for returning content to the browser.',
            code: `from django.http import HttpResponse, JsonResponse

def example_view(request):
    # Access request method
    if request.method == 'POST':
        # Access POST data
        username = request.POST.get('username')
        
    # Access GET parameters
    page = request.GET.get('page', 1)
    
    # Access headers
    user_agent = request.META.get('HTTP_USER_AGENT')
    
    # Return response
    return HttpResponse('Content', status=200)`
          },
          {
            name: 'JSON responses',
            definition: 'Django provides JsonResponse for returning JSON-encoded responses, commonly used for APIs.',
            code: `from django.http import JsonResponse

def api_posts(request):
    data = {
        'posts': [
            {'id': 1, 'title': 'First Post'},
            {'id': 2, 'title': 'Second Post'},
        ],
        'count': 2
    }
    return JsonResponse(data)

# For lists, set safe=False
def api_list(request):
    posts = ['Post 1', 'Post 2']
    return JsonResponse(posts, safe=False)`
          }
        ]
      }
    ]
  },
  {
    id: 'level2',
    emoji: '🟡',
    title: 'LEVEL 2: Templates & Static Files',
    description: 'Working with templates and serving static content',
    color: '#eab308',
    topics: [
      {
        title: '5. Django Templates',
        subtopics: [
          {
            name: 'Django Template Language (DTL)',
            definition: 'DTL is Django\'s built-in template system that allows you to generate dynamic HTML. It uses variables, tags, and filters to process data.',
            code: `<!-- templates/blog/post_detail.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{{ post.title }}</title>
</head>
<body>
    <h1>{{ post.title }}</h1>
    <p>By {{ post.author|upper }}</p>
    <p>Published: {{ post.created_at|date:"F d, Y" }}</p>
    <div>{{ post.content|safe }}</div>
</body>
</html>`,
            language: 'django'
          },
          {
            name: 'Template variables & filters',
            definition: 'Variables are accessed using {{ variable }}. Filters modify variables for display using the pipe character |.',
            code: `<!-- Variable usage -->
<h1>{{ title }}</h1>
<p>{{ user.username }}</p>

<!-- Common filters -->
{{ name|lower }}
{{ text|truncatewords:30 }}
{{ value|default:"N/A" }}
{{ list|length }}
{{ price|floatformat:2 }}
{{ date|date:"Y-m-d" }}

<!-- Chain filters -->
{{ text|lower|truncatewords:50 }}`,
            language: 'django'
          },
          {
            name: 'Control structures (if, for)',
            definition: 'Template tags control the logic and flow of template rendering using {% tag %} syntax.',
            code: `<!-- If statement -->
{% if user.is_authenticated %}
    <p>Welcome, {{ user.username }}!</p>
{% else %}
    <p>Please log in.</p>
{% endif %}

<!-- For loop -->
<ul>
{% for post in posts %}
    <li>{{ post.title }}</li>
{% empty %}
    <li>No posts available.</li>
{% endfor %}
</ul>

<!-- For loop with counter -->
{% for item in items %}
    <p>{{ forloop.counter }}. {{ item }}</p>
{% endfor %}`,
            language: 'django'
          },
          {
            name: 'Template inheritance',
            definition: 'Template inheritance allows you to build a base template with common elements and extend it in child templates, promoting code reuse.',
            code: `<!-- templates/base.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Site{% endblock %}</title>
</head>
<body>
    <nav>{% block nav %}Default nav{% endblock %}</nav>
    
    <main>
        {% block content %}{% endblock %}
    </main>
    
    <footer>{% block footer %}© 2025{% endblock %}</footer>
</body>
</html>

<!-- templates/blog/post_list.html -->
{% extends "base.html" %}

{% block title %}Blog Posts{% endblock %}

{% block content %}
    <h1>All Posts</h1>
    {% for post in posts %}
        <article>{{ post.title }}</article>
    {% endfor %}
{% endblock %}`,
            language: 'django'
          }
        ]
      },
      {
        title: '6. Static Files',
        subtopics: [
          {
            name: 'Static file configuration',
            definition: 'Static files (CSS, JavaScript, images) need to be properly configured in settings.py for Django to serve them correctly.',
            code: `# settings.py

# URL to use when referring to static files
STATIC_URL = '/static/'

# Directories where Django will look for static files
STATICFILES_DIRS = [
    BASE_DIR / 'static',
]

# Directory where collectstatic will collect files
STATIC_ROOT = BASE_DIR / 'staticfiles'`
          },
          {
            name: 'Using CSS, JS, images',
            definition: 'Use the {% static %} template tag to reference static files in templates. This ensures correct URLs in both development and production.',
            code: `<!-- Load static tag at top of template -->
{% load static %}

<!DOCTYPE html>
<html>
<head>
    <!-- CSS -->
    <link rel="stylesheet" href="{% static 'css/style.css' %}">
    
    <!-- JavaScript -->
    <script src="{% static 'js/script.js' %}"></script>
</head>
<body>
    <!-- Images -->
    <img src="{% static 'images/logo.png' %}" alt="Logo">
    
    <!-- Fonts -->
    <link rel="preload" href="{% static 'fonts/custom.woff2' %}" as="font">
</body>
</html>`,
            language: 'django'
          },
          {
            name: 'collectstatic command',
            definition: 'The collectstatic command gathers all static files from all apps into a single location (STATIC_ROOT) for production deployment.',
            code: `# Collect all static files for production
python manage.py collectstatic

# Collect without prompting for confirmation
python manage.py collectstatic --noinput

# Clear existing files before collecting
python manage.py collectstatic --clear`,
            language: 'bash'
          }
        ]
      }
    ]
  },
  {
    id: 'level3',
    emoji: '🟠',
    title: 'LEVEL 3: Models & Database',
    description: 'Database interactions with Django ORM',
    color: '#f97316',
    topics: [
      {
        title: '7. Django Models',
        subtopics: [
          {
            name: 'Creating models & Field types',
            definition: 'Models define the structure of your database. Each model is a Python class that subclasses django.db.models.Model. Each attribute represents a database field.',
            code: `# blog/models.py
from django.db import models
from django.contrib.auth.models import User

class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    content = models.TextField()
    excerpt = models.CharField(max_length=300, blank=True)
    
    # Numeric fields
    view_count = models.IntegerField(default=0)
    rating = models.DecimalField(max_digits=3, decimal_places=2)
    
    # Boolean
    published = models.BooleanField(default=False)
    
    # Date/Time
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Email and URL
    author_email = models.EmailField()
    website = models.URLField(blank=True)
    
    def __str__(self):
        return self.title`
          },
          {
            name: 'Model relationships - ForeignKey (One-to-Many)',
            definition: 'ForeignKey creates a one-to-many relationship. Each post has one author, but an author can have many posts.',
            code: `from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
    name = models.CharField(max_length=100)
    
    def __str__(self):
        return self.name

class Post(models.Model):
    title = models.CharField(max_length=200)
    # One-to-Many: Many posts can belong to one category
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,  # Delete posts when category is deleted
        related_name='posts'  # Access via category.posts.all()
    )
    
    # One-to-Many: Many posts can belong to one author
    author = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name='posts'
    )
    
# Usage:
# post.category  -> Get the category
# category.posts.all()  -> Get all posts in category
# user.posts.all()  -> Get all posts by user`
          },
          {
            name: 'Model relationships - ManyToMany',
            definition: 'ManyToManyField creates a many-to-many relationship. A post can have multiple tags, and a tag can belong to multiple posts.',
            code: `from django.db import models

class Tag(models.Model):
    name = models.CharField(max_length=50)
    
    def __str__(self):
        return self.name

class Post(models.Model):
    title = models.CharField(max_length=200)
    # Many-to-Many: Posts can have multiple tags
    tags = models.ManyToManyField(
        Tag,
        related_name='posts',
        blank=True
    )

# Usage:
# post.tags.add(tag1, tag2)  # Add tags
# post.tags.all()  # Get all tags
# post.tags.remove(tag1)  # Remove tag
# tag.posts.all()  # Get all posts with this tag`
          },
          {
            name: 'Model relationships - OneToOne',
            definition: 'OneToOneField creates a one-to-one relationship. Useful for extending existing models or creating profile models.',
            code: `from django.db import models
from django.contrib.auth.models import User

class UserProfile(models.Model):
    # One-to-One: Each user has exactly one profile
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    birth_date = models.DateField(null=True, blank=True)
    website = models.URLField(blank=True)
    
    def __str__(self):
        return f"{self.user.username}'s profile"

# Usage:
# user.profile.bio  # Access profile from user
# profile.user  # Access user from profile`
          },
          {
            name: 'Meta options & Model methods',
            definition: 'The Meta class defines metadata for the model. Model methods add custom functionality to your models.',
            code: `from django.db import models
from django.urls import reverse

class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']  # Default ordering
        verbose_name = 'Blog Post'
        verbose_name_plural = 'Blog Posts'
        db_table = 'blog_posts'  # Custom table name
        indexes = [
            models.Index(fields=['slug']),
        ]
    
    def __str__(self):
        return self.title
    
    def get_absolute_url(self):
        return reverse('post_detail', args=[self.slug])
    
    def is_recent(self):
        from django.utils import timezone
        from datetime import timedelta
        return self.created_at >= timezone.now() - timedelta(days=7)`
          }
        ]
      },
      {
        title: '8. Migrations',
        subtopics: [
          {
            name: 'makemigrations & migrate',
            definition: 'Migrations are Django\'s way of propagating changes you make to your models into your database schema.',
            code: `# Create migration files from model changes
python manage.py makemigrations

# Create migrations for specific app
python manage.py makemigrations blog

# Apply migrations to database
python manage.py migrate

# Apply migrations for specific app
python manage.py migrate blog

# Show migration status
python manage.py showmigrations`,
            language: 'bash'
          },
          {
            name: 'Migration operations',
            definition: 'Migration files contain operations that describe what changes to make to the database. You can customize migrations or create empty ones for data migrations.',
            code: `# Generate empty migration for data migration
python manage.py makemigrations --empty blog --name populate_slugs

# Example migration file
# blog/migrations/0002_populate_slugs.py
from django.db import migrations

def populate_slugs(apps, schema_editor):
    Post = apps.get_model('blog', 'Post')
    for post in Post.objects.all():
        post.slug = post.title.lower().replace(' ', '-')
        post.save()

class Migration(migrations.Migration):
    dependencies = [
        ('blog', '0001_initial'),
    ]
    
    operations = [
        migrations.RunPython(populate_slugs),
    ]`,
            language: 'bash'
          },
          {
            name: 'Rollback migrations',
            definition: 'You can rollback migrations to a previous state by specifying the migration name or number.',
            code: `# Rollback to specific migration
python manage.py migrate blog 0003

# Rollback all migrations for an app
python manage.py migrate blog zero

# Show SQL for a migration without applying it
python manage.py sqlmigrate blog 0001`,
            language: 'bash'
          }
        ]
      },
      {
        title: '9. Django Admin',
        subtopics: [
          {
            name: 'Registering models & Customizing admin',
            definition: 'Django provides a powerful admin interface. Register models to manage them through the admin site.',
            code: `# blog/admin.py
from django.contrib import admin
from .models import Post, Category, Tag

# Simple registration
admin.site.register(Tag)

# Customized registration
@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'author', 'published', 'created_at']
    list_filter = ['published', 'created_at', 'category']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'created_at'
    ordering = ['-created_at']
    
    # Customize form layout
    fieldsets = (
        ('Content', {
            'fields': ('title', 'slug', 'content', 'excerpt')
        }),
        ('Meta', {
            'fields': ('category', 'tags', 'author', 'published')
        }),
    )

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'post_count']
    
    def post_count(self, obj):
        return obj.posts.count()
    post_count.short_description = 'Number of Posts'`
          },
          {
            name: 'Inline models',
            definition: 'Inline models allow you to edit related objects on the same page as the parent object.',
            code: `from django.contrib import admin
from .models import Post, Comment

class CommentInline(admin.TabularInline):
    model = Comment
    extra = 1  # Number of empty forms
    fields = ['author', 'content', 'approved']

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    inlines = [CommentInline]
    list_display = ['title', 'author', 'created_at']

# StackedInline for more detailed forms
class CommentStackedInline(admin.StackedInline):
    model = Comment
    extra = 0
    readonly_fields = ['created_at']`
          }
        ]
      },
      {
        title: '10. Django ORM (QuerySets)',
        subtopics: [
          {
            name: 'CRUD operations',
            definition: 'Django ORM provides an intuitive API for creating, retrieving, updating, and deleting database records.',
            code: `from blog.models import Post, Category

# CREATE
post = Post.objects.create(
    title='My Post',
    content='Content here',
    published=True
)

# Or using save()
post = Post(title='Another Post')
post.content = 'More content'
post.save()

# RETRIEVE
all_posts = Post.objects.all()
post = Post.objects.get(id=1)
post = Post.objects.get(slug='my-post')

# UPDATE
post.title = 'Updated Title'
post.save()

# Bulk update
Post.objects.filter(published=False).update(published=True)

# DELETE
post.delete()

# Bulk delete
Post.objects.filter(created_at__year=2020).delete()`
          },
          {
            name: 'filter(), get(), exclude()',
            definition: 'QuerySet methods allow you to filter, retrieve, and exclude records based on specific criteria.',
            code: `from blog.models import Post

# filter() - returns QuerySet with multiple objects
published_posts = Post.objects.filter(published=True)
recent_posts = Post.objects.filter(created_at__gte='2025-01-01')

# get() - returns single object (raises error if not found)
post = Post.objects.get(id=1)
post = Post.objects.get(slug='my-slug')

# exclude() - opposite of filter
unpublished = Post.objects.exclude(published=True)

# Chain filters
posts = Post.objects.filter(
    published=True
).exclude(
    category__name='Draft'
).filter(
    created_at__year=2025
)

# Field lookups
Post.objects.filter(title__icontains='django')  # Case-insensitive
Post.objects.filter(id__in=[1, 2, 3])  # IN query
Post.objects.filter(created_at__lt='2025-01-01')  # Less than`
          },
          {
            name: 'Ordering, slicing & aggregation',
            definition: 'Order query results, slice QuerySets like lists, and perform aggregations like COUNT, SUM, AVG.',
            code: `from django.db.models import Count, Avg, Sum, Max
from blog.models import Post

# ORDERING
Post.objects.order_by('-created_at')  # Descending
Post.objects.order_by('title', '-created_at')  # Multiple fields

# SLICING
first_5 = Post.objects.all()[:5]
posts_6_to_10 = Post.objects.all()[5:10]
latest = Post.objects.order_by('-created_at')[0]

# AGGREGATION
from django.db.models import Count, Avg

# Count all posts
total = Post.objects.count()

# Aggregate functions
stats = Post.objects.aggregate(
    total=Count('id'),
    avg_views=Avg('view_count'),
    total_views=Sum('view_count'),
    max_views=Max('view_count')
)

# Annotation (add calculated fields to each object)
categories = Category.objects.annotate(
    post_count=Count('posts')
).filter(post_count__gt=5)`
          },
          {
            name: 'Q objects & F expressions',
            definition: 'Q objects allow complex queries with OR conditions. F expressions reference model field values in queries.',
            code: `from django.db.models import Q, F
from blog.models import Post

# Q OBJECTS - Complex queries with OR/AND
# Posts that are published OR have high views
posts = Post.objects.filter(
    Q(published=True) | Q(view_count__gt=1000)
)

# Posts that are published AND (in category 1 OR 2)
posts = Post.objects.filter(
    Q(published=True) &
    (Q(category_id=1) | Q(category_id=2))
)

# NOT queries
posts = Post.objects.filter(~Q(published=True))

# F EXPRESSIONS - Reference field values
# Find posts where views > likes
posts = Post.objects.filter(view_count__gt=F('like_count'))

# Update using field values
# Increment view count
Post.objects.all().update(view_count=F('view_count') + 1)

# Compare two fields
# Posts updated after creation (edited)
edited_posts = Post.objects.filter(updated_at__gt=F('created_at'))`
          },
          {
            name: 'Query optimization - select_related & prefetch_related',
            definition: 'Optimize database queries by reducing the number of database hits using select_related (ForeignKey) and prefetch_related (ManyToMany).',
            code: `from blog.models import Post

# BAD: N+1 query problem
posts = Post.objects.all()
for post in posts:
    print(post.author.username)  # Each iteration hits DB!

# GOOD: select_related for ForeignKey/OneToOne
# Single query with JOIN
posts = Post.objects.select_related('author', 'category')
for post in posts:
    print(post.author.username)  # No extra queries!

# prefetch_related for ManyToMany/Reverse ForeignKey
posts = Post.objects.prefetch_related('tags')
for post in posts:
    for tag in post.tags.all():  # No extra queries!
        print(tag.name)

# Combine both
posts = Post.objects.select_related(
    'author', 'category'
).prefetch_related(
    'tags', 'comments'
)

# Prefetch with filtering
from django.db.models import Prefetch
posts = Post.objects.prefetch_related(
    Prefetch('comments',
             queryset=Comment.objects.filter(approved=True))
)`
          }
        ]
      }
    ]
  },
  {
    id: 'level4',
    emoji: '🔵',
    title: 'LEVEL 4: Forms & Authentication',
    description: 'User input handling and authentication system',
    color: '#3b82f6',
    topics: [
      {
        title: '11. Django Forms',
        subtopics: [
          {
            name: 'Form classes & Built-in fields',
            definition: 'Django forms handle user input validation and rendering. Forms can be defined as Python classes with field types.',
            code: `# blog/forms.py
from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(
        max_length=100,
        widget=forms.TextInput(attrs={'placeholder': 'Your name'})
    )
    email = forms.EmailField()
    subject = forms.CharField(max_length=200)
    message = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 5})
    )
    subscribe = forms.BooleanField(required=False)
    
    # Choice field
    PRIORITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]
    priority = forms.ChoiceField(choices=PRIORITY_CHOICES)
    
    # Multiple choice
    interests = forms.MultipleChoiceField(
        choices=[('tech', 'Technology'), ('sports', 'Sports')],
        widget=forms.CheckboxSelectMultiple
    )`
          },
          {
            name: 'Form validation',
            definition: 'Django provides built-in validation and allows custom validation methods. Validation happens when you call is_valid().',
            code: `from django import forms
from django.core.exceptions import ValidationError

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    age = forms.IntegerField()
    
    # Clean individual field
    def clean_name(self):
        name = self.cleaned_data['name']
        if len(name) < 3:
            raise ValidationError('Name must be at least 3 characters')
        return name.title()  # Return cleaned value
    
    def clean_age(self):
        age = self.cleaned_data['age']
        if age < 18:
            raise ValidationError('Must be 18 or older')
        return age
    
    # Clean entire form (validate multiple fields together)
    def clean(self):
        cleaned_data = super().clean()
        name = cleaned_data.get('name')
        email = cleaned_data.get('email')
        
        if name and email and name.lower() in email.lower():
            raise ValidationError('Name cannot be in email')
        
        return cleaned_data`
          },
          {
            name: 'Handling form submissions',
            definition: 'Forms are processed in views. Check if the form is valid, then access cleaned data and perform actions.',
            code: `# views.py
from django.shortcuts import render, redirect
from .forms import ContactForm

def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            # Access cleaned data
            name = form.cleaned_data['name']
            email = form.cleaned_data['email']
            message = form.cleaned_data['message']
            
            # Process the data (send email, save to DB, etc.)
            # send_email(email, message)
            
            # Add success message
            from django.contrib import messages
            messages.success(request, 'Form submitted successfully!')
            
            return redirect('success_page')
    else:
        form = ContactForm()
    
    return render(request, 'contact.html', {'form': form})`
          },
          {
            name: 'Rendering forms in templates',
            definition: 'Django provides multiple ways to render forms in templates, from automatic rendering to manual control.',
            code: `<!-- Automatic rendering -->
<form method="post">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Submit</button>
</form>

<!-- As table -->
<form method="post">
    {% csrf_token %}
    <table>
        {{ form.as_table }}
    </table>
    <button type="submit">Submit</button>
</form>

<!-- Manual rendering with full control -->
<form method="post">
    {% csrf_token %}
    
    {% if form.errors %}
        <div class="errors">Please correct the errors below.</div>
    {% endif %}
    
    <div>
        {{ form.name.label_tag }}
        {{ form.name }}
        {% if form.name.errors %}
            <span class="error">{{ form.name.errors }}</span>
        {% endif %}
    </div>
    
    <div>
        {{ form.email.label_tag }}
        {{ form.email }}
        {{ form.email.errors }}
    </div>
    
    <button type="submit">Submit</button>
</form>`,
            language: 'django'
          }
        ]
      },
      {
        title: '12. ModelForms',
        subtopics: [
          {
            name: 'Creating ModelForms',
            definition: 'ModelForm automatically generates a form from a Django model, handling validation and saving to the database.',
            code: `# forms.py
from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ['title', 'content', 'category', 'tags', 'published']
        # Or exclude specific fields
        # exclude = ['author', 'created_at']
        
        # Custom widgets
        widgets = {
            'content': forms.Textarea(attrs={'rows': 10}),
            'title': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Enter title'
            }),
        }
        
        # Custom labels
        labels = {
            'published': 'Publish immediately?',
        }
        
        # Help text
        help_texts = {
            'tags': 'Separate tags with commas',
        }`
          },
          {
            name: 'ModelForm in views & Overriding save()',
            definition: 'ModelForms can be used in views to create and update model instances. Override save() for custom logic.',
            code: `# views.py
from django.shortcuts import render, redirect, get_object_or_404
from .models import Post
from .forms import PostForm

def create_post(request):
    if request.method == 'POST':
        form = PostForm(request.POST, request.FILES)
        if form.is_valid():
            post = form.save(commit=False)  # Don't save yet
            post.author = request.user  # Add author
            post.save()  # Now save
            form.save_m2m()  # Save many-to-many relationships
            return redirect('post_detail', pk=post.pk)
    else:
        form = PostForm()
    return render(request, 'post_form.html', {'form': form})

def update_post(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if request.method == 'POST':
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            form.save()
            return redirect('post_detail', pk=post.pk)
    else:
        form = PostForm(instance=post)
    return render(request, 'post_form.html', {'form': form})`
          }
        ]
      },
      {
        title: '13. Authentication System',
        subtopics: [
          {
            name: 'Login & Logout',
            definition: 'Django provides built-in views and functions for user authentication. Use authenticate() and login() to log users in.',
            code: `# views.py
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import render, redirect

def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            login(request, user)
            return redirect('home')
        else:
            return render(request, 'login.html', {
                'error': 'Invalid credentials'
            })
    return render(request, 'login.html')

def logout_view(request):
    logout(request)
    return redirect('home')

# Using built-in views in urls.py
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('login/', auth_views.LoginView.as_view(
        template_name='login.html'
    ), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
]`
          },
          {
            name: 'User registration',
            definition: 'Create new users with Django\'s User model. Use UserCreationForm or create custom registration forms.',
            code: `# views.py
from django.contrib.auth import login
from django.contrib.auth.forms import UserCreationForm
from django.shortcuts import render, redirect

def register(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)  # Auto-login after registration
            return redirect('home')
    else:
        form = UserCreationForm()
    return render(request, 'register.html', {'form': form})

# Custom registration form
from django import forms
from django.contrib.auth.models import User

class CustomUserCreationForm(UserCreationForm):
    email = forms.EmailField(required=True)
    first_name = forms.CharField(max_length=30)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'password1', 'password2']`
          },
          {
            name: 'Permissions & Login required',
            definition: 'Protect views with login_required decorator. Check permissions and restrict access to authorized users.',
            code: `# views.py
from django.contrib.auth.decorators import login_required, permission_required
from django.shortcuts import render

@login_required
def profile_view(request):
    return render(request, 'profile.html')

@login_required(login_url='/accounts/login/')
def dashboard_view(request):
    return render(request, 'dashboard.html')

# Permission required
@permission_required('blog.add_post', raise_exception=True)
def create_post(request):
    # Only users with 'add_post' permission can access
    return render(request, 'create_post.html')

# Check permissions in views
def some_view(request):
    if request.user.has_perm('blog.delete_post'):
        # User can delete posts
        pass
    
    if request.user.is_staff:
        # User is staff member
        pass

# In templates
{% if user.is_authenticated %}
    <p>Welcome, {{ user.username }}!</p>
{% else %}
    <a href="{% url 'login' %}">Login</a>
{% endif %}`,
            language: 'django'
          },
          {
            name: 'Custom User model',
            definition: 'Extend Django\'s User model by creating a custom user model. Must be done at the start of a project.',
            code: `# accounts/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)
    bio = models.TextField(blank=True)
    birth_date = models.DateField(null=True, blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    
    def __str__(self):
        return self.username

# settings.py
AUTH_USER_MODEL = 'accounts.CustomUser'

# Now use CustomUser in your app
from django.conf import settings

class Post(models.Model):
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )`
          }
        ]
      }
    ]
  },
  {
    id: 'level5',
    emoji: '🟣',
    title: 'LEVEL 5: Advanced Django',
    description: 'Class-based views, middleware, signals, and file handling',
    color: '#a855f7',
    topics: [
      {
        title: '14. Class-Based Views (CBV)',
        subtopics: [
          {
            name: 'Generic views - ListView & DetailView',
            definition: 'Class-based views provide reusable patterns. ListView displays a list of objects, DetailView shows a single object.',
            code: `# views.py
from django.views.generic import ListView, DetailView
from .models import Post

class PostListView(ListView):
    model = Post
    template_name = 'blog/post_list.html'
    context_object_name = 'posts'  # Default is 'object_list'
    paginate_by = 10
    
    def get_queryset(self):
        # Custom filtering
        return Post.objects.filter(published=True).order_by('-created_at')
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['categories'] = Category.objects.all()
        return context

class PostDetailView(DetailView):
    model = Post
    template_name = 'blog/post_detail.html'
    context_object_name = 'post'
    
    # By default uses 'pk' or 'slug' from URL
    slug_field = 'slug'
    slug_url_kwarg = 'slug'

# urls.py
urlpatterns = [
    path('posts/', PostListView.as_view(), name='post_list'),
    path('post/<slug:slug>/', PostDetailView.as_view(), name='post_detail'),
]`
          },
          {
            name: 'CreateView, UpdateView, DeleteView',
            definition: 'Generic editing views handle creating, updating, and deleting objects with minimal code.',
            code: `# views.py
from django.views.generic import CreateView, UpdateView, DeleteView
from django.urls import reverse_lazy
from .models import Post
from .forms import PostForm

class PostCreateView(CreateView):
    model = Post
    form_class = PostForm
    template_name = 'blog/post_form.html'
    success_url = reverse_lazy('post_list')
    
    def form_valid(self, form):
        form.instance.author = self.request.user
        return super().form_valid(form)

class PostUpdateView(UpdateView):
    model = Post
    form_class = PostForm
    template_name = 'blog/post_form.html'
    
    def get_success_url(self):
        return reverse_lazy('post_detail', kwargs={'pk': self.object.pk})

class PostDeleteView(DeleteView):
    model = Post
    template_name = 'blog/post_confirm_delete.html'
    success_url = reverse_lazy('post_list')

# urls.py
urlpatterns = [
    path('post/create/', PostCreateView.as_view(), name='post_create'),
    path('post/<int:pk>/edit/', PostUpdateView.as_view(), name='post_update'),
    path('post/<int:pk>/delete/', PostDeleteView.as_view(), name='post_delete'),
]`
          },
          {
            name: 'Mixins & Custom CBVs',
            definition: 'Mixins add reusable functionality to class-based views. Create custom mixins for common patterns.',
            code: `# views.py
from django.contrib.auth.mixins import LoginRequiredMixin, UserPassesTestMixin
from django.views.generic import CreateView, UpdateView

class PostCreateView(LoginRequiredMixin, CreateView):
    model = Post
    fields = ['title', 'content']
    login_url = '/login/'
    
    def form_valid(self, form):
        form.instance.author = self.request.user
        return super().form_valid(form)

# Custom mixin
class AuthorRequiredMixin(UserPassesTestMixin):
    def test_func(self):
        obj = self.get_object()
        return obj.author == self.request.user

class PostUpdateView(LoginRequiredMixin, AuthorRequiredMixin, UpdateView):
    model = Post
    fields = ['title', 'content']
    
    def handle_no_permission(self):
        messages.error(self.request, 'You can only edit your own posts')
        return redirect('post_list')

# Multiple mixins
from django.contrib.messages.views import SuccessMessageMixin

class PostCreateView(LoginRequiredMixin, SuccessMessageMixin, CreateView):
    model = Post
    fields = ['title', 'content']
    success_message = 'Post created successfully!'`
          }
        ]
      },
      {
        title: '15. Middleware',
        subtopics: [
          {
            name: 'Middleware basics & Custom middleware',
            definition: 'Middleware is a framework of hooks into Django\'s request/response processing. It\'s a way to process requests globally.',
            code: `# middleware.py
class SimpleMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        # Code executed before the view
        print(f'Before view: {request.path}')
        
        response = self.get_response(request)
        
        # Code executed after the view
        print(f'After view: {response.status_code}')
        
        return response

# Custom middleware example
class TimingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        import time
        start_time = time.time()
        
        response = self.get_response(request)
        
        duration = time.time() - start_time
        response['X-Page-Generation-Duration-ms'] = int(duration * 1000)
        
        return response

# settings.py
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'myapp.middleware.TimingMiddleware',  # Add custom middleware
    'django.middleware.common.CommonMiddleware',
    # ... other middleware
]`
          },
          {
            name: 'Process view & exception middleware',
            definition: 'Middleware can hook into different stages: process_view runs before the view, process_exception handles exceptions.',
            code: `# middleware.py
class CustomMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        return self.get_response(request)
    
    def process_view(self, request, view_func, view_args, view_kwargs):
        # Called before Django calls the view
        print(f'Calling view: {view_func.__name__}')
        return None  # Return None to continue processing
    
    def process_exception(self, request, exception):
        # Called when a view raises an exception
        if isinstance(exception, ValueError):
            return HttpResponse('Custom error page', status=400)
        return None  # Let Django handle other exceptions
    
    def process_template_response(self, request, response):
        # Called after view returns TemplateResponse
        response.context_data['extra_data'] = 'Added by middleware'
        return response`
          }
        ]
      },
      {
        title: '16. Signals',
        subtopics: [
          {
            name: 'Built-in signals',
            definition: 'Signals allow decoupled applications to get notified when actions occur. Django provides built-in signals for common events.',
            code: `# signals.py
from django.db.models.signals import post_save, pre_save, post_delete
from django.contrib.auth.signals import user_logged_in
from django.dispatch import receiver
from django.contrib.auth.models import User
from .models import Post, UserProfile

# Receiver decorator
@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)

@receiver(post_save, sender=Post)
def notify_on_post_save(sender, instance, created, **kwargs):
    if created:
        # Send notification email
        print(f'New post created: {instance.title}')
    else:
        print(f'Post updated: {instance.title}')

@receiver(post_delete, sender=Post)
def cleanup_on_delete(sender, instance, **kwargs):
    # Clean up related files, cache, etc.
    print(f'Post deleted: {instance.title}')

@receiver(user_logged_in)
def log_user_login(sender, request, user, **kwargs):
    print(f'User {user.username} logged in')

# Register signals in apps.py
# apps.py
from django.apps import AppConfig

class BlogConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'blog'
    
    def ready(self):
        import blog.signals  # Import signals`
          },
          {
            name: 'Custom signals',
            definition: 'Create custom signals for application-specific events. Use Signal() to define and send() to trigger.',
            code: `# signals.py
from django.dispatch import Signal, receiver

# Define custom signal
post_viewed = Signal()

# views.py
from .signals import post_viewed

def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk)
    
    # Send signal
    post_viewed.send(
        sender=post.__class__,
        instance=post,
        request=request
    )
    
    return render(request, 'post_detail.html', {'post': post})

# receivers.py
from django.dispatch import receiver
from .signals import post_viewed

@receiver(post_viewed)
def increment_view_count(sender, instance, request, **kwargs):
    instance.view_count += 1
    instance.save(update_fields=['view_count'])

@receiver(post_viewed)
def log_view(sender, instance, request, **kwargs):
    print(f'Post {instance.id} viewed by {request.user}')`
          }
        ]
      },
      {
        title: '17. File & Image Handling',
        subtopics: [
          {
            name: 'File and Image uploads',
            definition: 'Django handles file uploads through FileField and ImageField. Configure MEDIA_ROOT and MEDIA_URL in settings.',
            code: `# settings.py
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# models.py
from django.db import models

class Document(models.Model):
    title = models.CharField(max_length=200)
    file = models.FileField(upload_to='documents/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    avatar = models.ImageField(
        upload_to='avatars/%Y/%m/',  # Organized by date
        blank=True,
        null=True
    )
    
    def delete(self, *args, **kwargs):
        # Delete file when model is deleted
        if self.avatar:
            self.avatar.delete()
        super().delete(*args, **kwargs)

# urls.py (development only)
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # ... your patterns
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)`
          },
          {
            name: 'File upload forms & validation',
            definition: 'Handle file uploads in forms and views. Add validation for file size, type, and dimensions.',
            code: `# forms.py
from django import forms
from .models import Document

class DocumentForm(forms.ModelForm):
    class Meta:
        model = Document
        fields = ['title', 'file']
    
    def clean_file(self):
        file = self.cleaned_data.get('file')
        
        # Validate file size (5MB max)
        if file.size > 5 * 1024 * 1024:
            raise forms.ValidationError('File too large. Max 5MB.')
        
        # Validate file extension
        allowed_extensions = ['.pdf', '.doc', '.docx']
        ext = file.name.split('.')[-1].lower()
        if f'.{ext}' not in allowed_extensions:
            raise forms.ValidationError('Invalid file type.')
        
        return file

# views.py
from django.shortcuts import render, redirect
from .forms import DocumentForm

def upload_file(request):
    if request.method == 'POST':
        form = DocumentForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('success')
    else:
        form = DocumentForm()
    return render(request, 'upload.html', {'form': form})

# Template
<!-- upload.html -->
<form method="post" enctype="multipart/form-data">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Upload</button>
</form>`,
            language: 'django'
          }
        ]
      }
    ]
  },
  {
    id: 'level6',
    emoji: '🔴',
    title: 'LEVEL 6: Django REST Framework',
    description: 'Building RESTful APIs with Django',
    color: '#ef4444',
    topics: [
      {
        title: '18. Django REST Framework Basics',
        subtopics: [
          {
            name: 'DRF setup & Serializers',
            definition: 'Django REST Framework (DRF) is a powerful toolkit for building Web APIs. Serializers convert complex data types to Python datatypes.',
            code: `# Install DRF
pip install djangorestframework

# settings.py
INSTALLED_APPS = [
    # ...
    'rest_framework',
]

REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10
}

# serializers.py
from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'author', 'author_name', 'created_at']
        read_only_fields = ['author', 'created_at']
    
    def validate_title(self, value):
        if len(value) < 5:
            raise serializers.ValidationError('Title too short')
        return value`,
            language: 'bash'
          },
          {
            name: 'API Views & ViewSets',
            definition: 'DRF provides APIView for basic views and ViewSets for CRUD operations with minimal code.',
            code: `# views.py
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Post
from .serializers import PostSerializer

# Function-based API view
@api_view(['GET', 'POST'])
def post_list(request):
    if request.method == 'GET':
        posts = Post.objects.all()
        serializer = PostSerializer(posts, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = PostSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(author=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# ViewSet (recommended)
class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

# urls.py
from rest_framework.routers import DefaultRouter
from .views import PostViewSet

router = DefaultRouter()
router.register(r'posts', PostViewSet)

urlpatterns = router.urls`
          }
        ]
      },
      {
        title: '19. DRF Authentication & Permissions',
        subtopics: [
          {
            name: 'Token & JWT Authentication',
            definition: 'DRF supports multiple authentication methods. Token authentication uses a token-based scheme, JWT is stateless.',
            code: `# settings.py
INSTALLED_APPS = [
    # ...
    'rest_framework.authtoken',
]

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ],
}

# Run migration for tokens
python manage.py migrate

# Generate tokens for users
from rest_framework.authtoken.models import Token
from django.contrib.auth.models import User

user = User.objects.get(username='john')
token = Token.objects.create(user=user)
print(token.key)

# views.py - Login to get token
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('api-token-auth/', obtain_auth_token),
]

# Client usage:
# Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b`,
            language: 'bash'
          },
          {
            name: 'Permissions & Custom permissions',
            definition: 'Control access to API endpoints with permission classes. Create custom permissions for complex requirements.',
            code: `# views.py
from rest_framework import viewsets, permissions

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

# Custom permission
from rest_framework import permissions

class IsAuthorOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Read permissions for any request
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions only for author
        return obj.author == request.user

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticated, IsAuthorOrReadOnly]

# Built-in permissions:
# - AllowAny
# - IsAuthenticated
# - IsAdminUser
# - IsAuthenticatedOrReadOnly`
          }
        ]
      },
      {
        title: '20. Advanced DRF',
        subtopics: [
          {
            name: 'Pagination, Filtering & Searching',
            definition: 'DRF provides built-in pagination, filtering, and search capabilities for querysets.',
            code: `# settings.py
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
    'DEFAULT_FILTER_BACKENDS': [
        'rest_framework.filters.SearchFilter',
        'rest_framework.filters.OrderingFilter',
    ],
}

# Install django-filter
pip install django-filter

# Add to INSTALLED_APPS
INSTALLED_APPS = [
    # ...
    'django_filters',
]

# views.py
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    
    filterset_fields = ['category', 'published', 'author']
    search_fields = ['title', 'content']
    ordering_fields = ['created_at', 'title']

# API usage:
# /api/posts/?category=1&published=true
# /api/posts/?search=django
# /api/posts/?ordering=-created_at`,
            language: 'bash'
          },
          {
            name: 'Nested serializers',
            definition: 'Serializers can be nested to represent relationships. Control depth and customize nested representations.',
            code: `# serializers.py
from rest_framework import serializers
from .models import Post, Comment, Category

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'author', 'content', 'created_at']

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

class PostSerializer(serializers.ModelSerializer):
    # Nested serializers
    comments = CommentSerializer(many=True, read_only=True)
    category = CategorySerializer(read_only=True)
    
    # Or use depth for automatic nesting
    # class Meta:
    #     model = Post
    #     fields = '__all__'
    #     depth = 1
    
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'category', 'comments', 'created_at']

# Writable nested serializers
class PostCreateSerializer(serializers.ModelSerializer):
    category_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = Post
        fields = ['title', 'content', 'category_id']
    
    def create(self, validated_data):
        category_id = validated_data.pop('category_id')
        post = Post.objects.create(
            category_id=category_id,
            **validated_data
        )
        return post`
          }
        ]
      }
    ]
  },
  {
    id: 'level7',
    emoji: '🟤',
    title: 'LEVEL 7: Security, Testing & Optimization',
    description: 'Security best practices, testing, and performance',
    color: '#92400e',
    topics: [
      {
        title: '21. Django Security',
        subtopics: [
          {
            name: 'CSRF & XSS protection',
            definition: 'Django provides built-in protection against Cross-Site Request Forgery (CSRF) and Cross-Site Scripting (XSS) attacks.',
            code: `# CSRF Protection
# Django automatically adds CSRF middleware

# In forms, always include csrf_token
<form method="post">
    {% csrf_token %}
    <!-- form fields -->
</form>

# For AJAX requests
# Get CSRF token from cookie
function getCookie(name) {
    let value = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
    return value ? value.pop() : '';
}

fetch('/api/endpoint/', {
    method: 'POST',
    headers: {
        'X-CSRFToken': getCookie('csrftoken'),
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(data)
});

# XSS Protection
# Django templates auto-escape by default
{{ user_input }}  <!-- Automatically escaped -->

# To render HTML (use with caution!)
{{ trusted_html|safe }}

# In views, escape user input
from django.utils.html import escape
safe_text = escape(user_input)`,
            language: 'django'
          },
          {
            name: 'SQL injection prevention & Secure settings',
            definition: 'Django ORM prevents SQL injection. Always use parameterized queries. Configure security settings for production.',
            code: `# SAFE - Django ORM prevents SQL injection
Post.objects.filter(title=user_input)

# UNSAFE - Never do this!
# Post.objects.raw(f"SELECT * FROM posts WHERE title = '{user_input}'")

# If you must use raw SQL, use parameters
Post.objects.raw('SELECT * FROM posts WHERE title = %s', [user_input])

# settings.py - Production security settings
DEBUG = False  # Never True in production!

ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']

# Security middleware
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    # ...
]

# Security settings
SECURE_SSL_REDIRECT = True  # Redirect HTTP to HTTPS
SESSION_COOKIE_SECURE = True  # HTTPS only cookies
CSRF_COOKIE_SECURE = True
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'  # Prevent clickjacking

# HSTS (HTTP Strict Transport Security)
SECURE_HSTS_SECONDS = 31536000  # 1 year
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True

# Use environment variables for secrets
import os
SECRET_KEY = os.environ.get('SECRET_KEY')
DATABASE_PASSWORD = os.environ.get('DB_PASSWORD')`
          }
        ]
      },
      {
        title: '22. Testing in Django',
        subtopics: [
          {
            name: 'Unit tests & TestCase',
            definition: 'Django provides a testing framework based on Python\'s unittest. Use TestCase for database-backed tests.',
            code: `# blog/tests.py
from django.test import TestCase
from django.contrib.auth.models import User
from .models import Post, Category

class PostModelTest(TestCase):
    @classmethod
    def setUpTestData(cls):
        # Set up non-modified objects used by all test methods
        user = User.objects.create_user(username='testuser', password='12345')
        category = Category.objects.create(name='Test Category')
        Post.objects.create(
            title='Test Post',
            content='Test content',
            author=user,
            category=category
        )
    
    def test_post_creation(self):
        post = Post.objects.get(id=1)
        self.assertEqual(post.title, 'Test Post')
    
    def test_str_method(self):
        post = Post.objects.get(id=1)
        self.assertEqual(str(post), 'Test Post')
    
    def test_get_absolute_url(self):
        post = Post.objects.get(id=1)
        self.assertEqual(post.get_absolute_url(), '/post/1/')

# Run tests
python manage.py test

# Run specific test
python manage.py test blog.tests.PostModelTest.test_post_creation

# Run with verbosity
python manage.py test --verbosity=2`,
            language: 'bash'
          },
          {
            name: 'View tests & API testing',
            definition: 'Test views and API endpoints using Django\'s test client. Verify status codes, redirects, and response content.',
            code: `# tests.py
from django.test import TestCase, Client
from django.urls import reverse
from django.contrib.auth.models import User
from .models import Post

class PostViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='test', password='test123')
        self.post = Post.objects.create(
            title='Test Post',
            content='Content',
            author=self.user
        )
    
    def test_post_list_view(self):
        response = self.client.get(reverse('post_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Test Post')
        self.assertTemplateUsed(response, 'blog/post_list.html')
    
    def test_post_detail_view(self):
        response = self.client.get(reverse('post_detail', args=[self.post.pk]))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.context['post'], self.post)
    
    def test_login_required(self):
        response = self.client.get(reverse('post_create'))
        self.assertEqual(response.status_code, 302)  # Redirect to login
    
    def test_create_post_authenticated(self):
        self.client.login(username='test', password='test123')
        response = self.client.post(reverse('post_create'), {
            'title': 'New Post',
            'content': 'New content',
        })
        self.assertEqual(response.status_code, 302)  # Redirect after create
        self.assertTrue(Post.objects.filter(title='New Post').exists())

# API Testing
from rest_framework.test import APITestCase
from rest_framework import status

class PostAPITest(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='test', password='test123')
    
    def test_get_posts(self):
        response = self.client.get('/api/posts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
    
    def test_create_post_authenticated(self):
        self.client.force_authenticate(user=self.user)
        data = {'title': 'API Post', 'content': 'Content'}
        response = self.client.post('/api/posts/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)`
          }
        ]
      },
      {
        title: '23. Performance Optimization',
        subtopics: [
          {
            name: 'Query optimization',
            definition: 'Optimize database queries using select_related, prefetch_related, and analyzing query performance.',
            code: `# Bad: N+1 queries
posts = Post.objects.all()
for post in posts:
    print(post.author.username)  # Extra query for each post!

# Good: Use select_related for ForeignKey
posts = Post.objects.select_related('author', 'category')
for post in posts:
    print(post.author.username)  # No extra queries!

# Good: Use prefetch_related for ManyToMany
posts = Post.objects.prefetch_related('tags')
for post in posts:
    print([tag.name for tag in post.tags.all()])  # No extra queries!

# Analyze queries
from django.db import connection
from django.db import reset_queries

reset_queries()
# ... your code ...
print(len(connection.queries))  # Number of queries
print(connection.queries)  # Actual SQL queries

# Use only() and defer() to limit fields
posts = Post.objects.only('title', 'created_at')  # Only fetch these fields
posts = Post.objects.defer('content')  # Fetch all except content

# Use values() for dictionaries instead of model instances
posts = Post.objects.values('id', 'title')  # Returns dicts
# [{'id': 1, 'title': 'Post 1'}, ...]

# Bulk operations
Post.objects.bulk_create([
    Post(title=f'Post {i}', content='...')
    for i in range(100)
])

# Update without fetching
Post.objects.filter(category=old_cat).update(category=new_cat)`
          },
          {
            name: 'Caching strategies',
            definition: 'Django provides multiple caching mechanisms to improve performance by storing expensive operations.',
            code: `# settings.py - Cache configuration
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.redis.RedisCache',
        'LOCATION': 'redis://127.0.0.1:6379/1',
    }
}

# Or memcached
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.memcached.PyMemcacheCache',
        'LOCATION': '127.0.0.1:11211',
    }
}

# Low-level cache API
from django.core.cache import cache

# Set cache
cache.set('my_key', 'my_value', timeout=300)  # 5 minutes

# Get cache
value = cache.get('my_key', default='default_value')

# Delete cache
cache.delete('my_key')

# View-level caching
from django.views.decorators.cache import cache_page

@cache_page(60 * 15)  # Cache for 15 minutes
def my_view(request):
    return render(request, 'template.html')

# Template fragment caching
{% load cache %}
{% cache 500 sidebar %}
    <!-- Expensive sidebar computation -->
{% endcache %}

# Per-site caching in middleware
MIDDLEWARE = [
    'django.middleware.cache.UpdateCacheMiddleware',
    # ... other middleware ...
    'django.middleware.cache.FetchFromCacheMiddleware',
]`,
            language: 'django'
          },
          {
            name: 'Django Debug Toolbar',
            definition: 'Django Debug Toolbar is a configurable set of panels that display debug information about the current request/response.',
            code: `# Install
pip install django-debug-toolbar

# settings.py
INSTALLED_APPS = [
    # ...
    'debug_toolbar',
]

MIDDLEWARE = [
    # ...
    'debug_toolbar.middleware.DebugToolbarMiddleware',
]

INTERNAL_IPS = [
    '127.0.0.1',
]

# urls.py
from django.urls import include

urlpatterns = [
    # ...
    path('__debug__/', include('debug_toolbar.urls')),
]

# The toolbar shows:
# - SQL queries and their execution time
# - Template rendering time
# - Cache hits/misses
# - HTTP headers
# - Request/response data
# - Signals
# - Logging messages`,
            language: 'bash'
          }
        ]
      }
    ]
  },
  {
    id: 'level8',
    emoji: '⚫',
    title: 'LEVEL 8: Deployment & Production',
    description: 'Deploying Django applications to production',
    color: '#1f2937',
    topics: [
      {
        title: '24. Production Settings',
        subtopics: [
          {
            name: 'Environment variables & Settings separation',
            definition: 'Separate development and production settings. Use environment variables for sensitive data.',
            code: `# Install python-decouple
pip install python-decouple

# Create .env file (add to .gitignore!)
DEBUG=False
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost/dbname
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com

# settings.py
from decouple import config, Csv

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)
ALLOWED_HOSTS = config('ALLOWED_HOSTS', cast=Csv())

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME'),
        'USER': config('DB_USER'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST', default='localhost'),
        'PORT': config('DB_PORT', default='5432'),
    }
}

# Or split settings into multiple files
# settings/
#     __init__.py
#     base.py
#     development.py
#     production.py

# settings/production.py
from .base import *

DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com']
# ... production-specific settings`,
            language: 'bash'
          }
        ]
      },
      {
        title: '25. Deployment',
        subtopics: [
          {
            name: 'WSGI & Gunicorn',
            definition: 'Deploy Django with a WSGI server like Gunicorn behind a reverse proxy like Nginx.',
            code: `# Install Gunicorn
pip install gunicorn

# Run Gunicorn
gunicorn myproject.wsgi:application --bind 0.0.0.0:8000

# Gunicorn with workers
gunicorn myproject.wsgi:application \\
    --bind 0.0.0.0:8000 \\
    --workers 3 \\
    --timeout 120 \\
    --access-logfile - \\
    --error-logfile -

# Create systemd service file
# /etc/systemd/system/gunicorn.service
[Unit]
Description=gunicorn daemon
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/path/to/project
ExecStart=/path/to/venv/bin/gunicorn \\
    --workers 3 \\
    --bind unix:/path/to/project/gunicorn.sock \\
    myproject.wsgi:application

[Install]
WantedBy=multi-user.target

# Start service
sudo systemctl start gunicorn
sudo systemctl enable gunicorn`,
            language: 'bash'
          },
          {
            name: 'Nginx configuration',
            definition: 'Use Nginx as a reverse proxy to serve Django and static files efficiently.',
            code: `# /etc/nginx/sites-available/myproject
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location = /favicon.ico { access_log off; log_not_found off; }
    
    location /static/ {
        alias /path/to/project/staticfiles/;
    }
    
    location /media/ {
        alias /path/to/project/media/;
    }

    location / {
        proxy_pass http://unix:/path/to/project/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/myproject /etc/nginx/sites-enabled

# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx

# SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com`,
            language: 'nginx'
          },
          {
            name: 'Static files & Database in production',
            definition: 'Collect static files and configure production database with proper settings.',
            code: `# settings.py - Production static files
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Collect static files
python manage.py collectstatic --noinput

# Use WhiteNoise for serving static files (alternative)
pip install whitenoise

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # Add this
    # ...
]

STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

# Production database - PostgreSQL
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'mydatabase',
        'USER': 'myuser',
        'PASSWORD': 'mypassword',
        'HOST': 'localhost',
        'PORT': '5432',
        'CONN_MAX_AGE': 600,  # Connection pooling
    }
}

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser`,
            language: 'bash'
          }
        ]
      },
      {
        title: '26. Scaling Django',
        subtopics: [
          {
            name: 'Caching & Background tasks with Celery',
            definition: 'Scale Django with caching layers and offload heavy tasks to background workers using Celery.',
            code: `# Install Celery and Redis
pip install celery redis

# myproject/celery.py
from celery import Celery
import os

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'myproject.settings')

app = Celery('myproject')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()

# settings.py
CELERY_BROKER_URL = 'redis://localhost:6379/0'
CELERY_RESULT_BACKEND = 'redis://localhost:6379/0'
CELERY_ACCEPT_CONTENT = ['json']
CELERY_TASK_SERIALIZER = 'json'

# myproject/__init__.py
from .celery import app as celery_app
__all__ = ('celery_app',)

# tasks.py
from celery import shared_task
from django.core.mail import send_mail

@shared_task
def send_email_task(subject, message, recipient):
    send_mail(
        subject,
        message,
        'from@example.com',
        [recipient],
        fail_silently=False,
    )
    return f'Email sent to {recipient}'

# Usage in views
from .tasks import send_email_task

def some_view(request):
    # Run asynchronously
    send_email_task.delay(
        'Hello',
        'This is a test',
        'user@example.com'
    )
    return HttpResponse('Email queued')

# Start Celery worker
celery -A myproject worker -l info

# Start Celery beat (for scheduled tasks)
celery -A myproject beat -l info`,
            language: 'bash'
          },
          {
            name: 'Logging & Monitoring',
            definition: 'Set up comprehensive logging and monitoring for production Django applications.',
            code: `# settings.py - Logging configuration
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'formatters': {
        'verbose': {
            'format': '{levelname} {asctime} {module} {message}',
            'style': '{',
        },
    },
    'handlers': {
        'file': {
            'level': 'ERROR',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': '/path/to/logs/django.log',
            'maxBytes': 1024*1024*15,  # 15MB
            'backupCount': 10,
            'formatter': 'verbose',
        },
        'console': {
            'level': 'INFO',
            'class': 'logging.StreamHandler',
            'formatter': 'verbose',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file', 'console'],
            'level': 'INFO',
            'propagate': True,
        },
        'myapp': {
            'handlers': ['file', 'console'],
            'level': 'DEBUG',
            'propagate': False,
        },
    },
}

# Using logging in code
import logging

logger = logging.getLogger(__name__)

def my_view(request):
    logger.info('User accessed my_view')
    try:
        # some code
        pass
    except Exception as e:
        logger.error(f'Error in my_view: {str(e)}', exc_info=True)

# Install Sentry for error tracking
pip install sentry-sdk

import sentry_sdk
from sentry_sdk.integrations.django import DjangoIntegration

sentry_sdk.init(
    dsn="your-sentry-dsn",
    integrations=[DjangoIntegration()],
    traces_sample_rate=1.0,
)`
          }
        ]
      }
    ]
  }
];
