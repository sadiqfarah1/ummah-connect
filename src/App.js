import React, { useState } from 'react';
import { Calendar, MapPin, BookOpen, Home, User, Search, Heart, MessageCircle, Share2, Clock, Users, Settings, Plus, X, Filter, Bookmark, Image, Video, FileText, ChevronRight, Bell, Lock, HelpCircle, LogOut, Edit } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState(new Set());
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [eventFilter, setEventFilter] = useState('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Sample data
  const posts = [
    {
      id: 1,
      type: 'hadith',
      author: 'Daily Reminder',
      time: '2h ago',
      content: 'The Prophet ﷺ said: "The best of people are those who are most beneficial to others."',
      reference: 'Sahih al-Bukhari',
      likes: 124,
      comments: 8
    },
    {
      id: 2,
      type: 'lecture',
      author: 'Sheikh Omar Suleiman',
      time: '5h ago',
      title: 'The Power of Patience in Difficult Times',
      thumbnail: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=500&h=300&fit=crop',
      duration: '45 min',
      likes: 342,
      comments: 23
    },
    {
      id: 3,
      type: 'verse',
      author: 'Quran Daily',
      time: '8h ago',
      content: 'Indeed, with hardship comes ease.',
      reference: 'Surah Ash-Sharh 94:6',
      likes: 289,
      comments: 15
    }
  ];

  const events = [
    {
      id: 1,
      title: 'Friday Jummah Prayer',
      masjid: 'Islamic Center of San Diego',
      location: 'Downtown San Diego',
      date: 'Dec 13, 2024',
      time: '1:30 PM',
      attendees: 156,
      category: 'prayer',
      image: 'https://images.unsplash.com/photo-1584286595398-a59f31b1d327?w=400&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Youth Halaqa: Building Character',
      masjid: 'Masjid Ibrahim',
      location: 'La Jolla',
      date: 'Dec 14, 2024',
      time: '7:00 PM',
      attendees: 45,
      category: 'youth',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Community Iftar Planning',
      masjid: 'North County Islamic Center',
      location: 'Escondido',
      date: 'Dec 15, 2024',
      time: '6:30 PM',
      attendees: 28,
      category: 'community',
      image: 'https://images.unsplash.com/photo-1609599006353-e3f9a2b08691?w=400&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Sisters Circle: Tafseer Study',
      masjid: 'Islamic Center of San Diego',
      location: 'Downtown San Diego',
      date: 'Dec 16, 2024',
      time: '10:00 AM',
      attendees: 32,
      category: 'sisters',
      image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?w=400&h=200&fit=crop'
    },
    {
      id: 5,
      title: 'Islamic Finance Workshop',
      masjid: 'Masjid Ibrahim',
      location: 'La Jolla',
      date: 'Dec 17, 2024',
      time: '2:00 PM',
      attendees: 67,
      category: 'lecture',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=200&fit=crop'
    }
  ];

  const nearbyMasajid = [
    {
      id: 1,
      name: 'Islamic Center of San Diego',
      location: '7050 Eckstrom Ave, San Diego',
      distance: '2.3 mi',
      nextPrayer: 'Dhuhr',
      nextTime: '12:45 PM',
      iqamah: '1:00 PM'
    },
    {
      id: 2,
      name: 'Masjid Ibrahim',
      location: '6777 Miramar Rd, San Diego',
      distance: '4.7 mi',
      nextPrayer: 'Dhuhr',
      nextTime: '12:45 PM',
      iqamah: '1:15 PM'
    },
    {
      id: 3,
      name: 'North County Islamic Center',
      location: '1717 E Valley Pkwy, Escondido',
      distance: '8.2 mi',
      nextPrayer: 'Dhuhr',
      nextTime: '12:45 PM',
      iqamah: '1:00 PM'
    }
  ];

  const userProfile = {
    name: 'Sadiq Farah',
    username: '@sadiqfarah',
    bio: 'Passionate about building tools for the Muslim community',
    location: 'San Diego, CA',
    joined: 'November 2024',
    following: 127,
    followers: 342,
    posts: 45
  };

  const handleLike = (postId) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(postId)) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    setLikedPosts(newLiked);
  };

  const handleBookmark = (postId) => {
    const newBookmarked = new Set(bookmarkedPosts);
    if (newBookmarked.has(postId)) {
      newBookmarked.delete(postId);
    } else {
      newBookmarked.add(postId);
    }
    setBookmarkedPosts(newBookmarked);
  };

  const filteredEvents = eventFilter === 'all' 
    ? events 
    : events.filter(event => event.category === eventFilter);

  const PostCard = ({ post }) => (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author">
          <div className="author-avatar">{post.author[0]}</div>
          <div>
            <div className="author-name">{post.author}</div>
            <div className="post-time">{post.time}</div>
          </div>
        </div>
        <button 
          className={`bookmark-btn ${bookmarkedPosts.has(post.id) ? 'active' : ''}`}
          onClick={() => handleBookmark(post.id)}
        >
          <Bookmark size={18} fill={bookmarkedPosts.has(post.id) ? 'currentColor' : 'none'} />
        </button>
      </div>
      
      {post.type === 'lecture' && post.thumbnail && (
        <div className="post-thumbnail">
          <img src={post.thumbnail} alt={post.title} />
          <div className="duration-badge">{post.duration}</div>
        </div>
      )}
      
      <div className="post-content">
        {post.title && <h3 className="post-title">{post.title}</h3>}
        {post.content && <p className="post-text">{post.content}</p>}
        {post.reference && <div className="post-reference">— {post.reference}</div>}
      </div>
      
      <div className="post-actions">
        <button 
          className={`action-btn ${likedPosts.has(post.id) ? 'active' : ''}`}
          onClick={() => handleLike(post.id)}
        >
          <Heart size={20} fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} />
          <span>{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
        </button>
        <button className="action-btn">
          <MessageCircle size={20} />
          <span>{post.comments}</span>
        </button>
        <button className="action-btn">
          <Share2 size={20} />
        </button>
      </div>
    </div>
  );

  const EventCard = ({ event, onClick }) => (
    <div className="event-card" onClick={() => onClick(event)}>
      <div className="event-image">
        <img src={event.image} alt={event.title} />
        <div className="event-attendees">
          <Users size={14} />
          <span>{event.attendees} attending</span>
        </div>
        <div className="event-category-badge">{event.category}</div>
      </div>
      <div className="event-details">
        <h3 className="event-title">{event.title}</h3>
        <div className="event-masjid">{event.masjid}</div>
        <div className="event-info">
          <div className="event-info-item">
            <Calendar size={14} />
            <span>{event.date}</span>
          </div>
          <div className="event-info-item">
            <Clock size={14} />
            <span>{event.time}</span>
          </div>
          <div className="event-info-item">
            <MapPin size={14} />
            <span>{event.location}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const MasjidCard = ({ masjid }) => (
    <div className="masjid-card">
      <div className="masjid-info">
        <div className="masjid-name">{masjid.name}</div>
        <div className="masjid-location">
          <MapPin size={14} />
          {masjid.location}
        </div>
        <div className="masjid-distance">{masjid.distance} away</div>
      </div>
      <div className="masjid-prayer">
        <div className="prayer-label">Next: {masjid.nextPrayer}</div>
        <div className="prayer-time">{masjid.nextTime}</div>
        <div className="iqamah-time">Iqamah: {masjid.iqamah}</div>
      </div>
    </div>
  );

  const CreatePostModal = () => (
    <div className="modal-overlay" onClick={() => setShowCreatePost(false)}>
      <div className="modal-content create-post-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{fontSize: '20px', fontWeight: '700'}}>Create Post</h2>
          <button className="modal-close" onClick={() => setShowCreatePost(false)}>
            <X size={20} />
          </button>
        </div>
        
        <div className="create-post-options">
          <button className="post-type-btn">
            <FileText size={24} />
            <span>Share Reminder</span>
          </button>
          <button className="post-type-btn">
            <Image size={24} />
            <span>Upload Image</span>
          </button>
          <button className="post-type-btn">
            <Video size={24} />
            <span>Share Video</span>
          </button>
        </div>
        
        <textarea 
          className="post-textarea"
          placeholder="Share something beneficial with the community..."
          rows={6}
        />
        
        <button className="create-post-submit">Post</button>
      </div>
    </div>
  );

  const ProfileScreen = () => (
    <div className="profile-screen">
      <div className="profile-header">
        <button className="back-btn" onClick={() => setShowProfile(false)}>
          ← Back
        </button>
        <button className="settings-icon" onClick={() => {
          setShowProfile(false);
          setShowSettings(true);
        }}>
          <Settings size={20} />
        </button>
      </div>
      
      <div className="profile-info">
        <div className="profile-avatar-large">SF</div>
        <h2 className="profile-name">{userProfile.name}</h2>
        <p className="profile-username">{userProfile.username}</p>
        <p className="profile-bio">{userProfile.bio}</p>
        
        <div className="profile-meta">
          <div className="profile-meta-item">
            <MapPin size={14} />
            <span>{userProfile.location}</span>
          </div>
          <div className="profile-meta-item">
            <Calendar size={14} />
            <span>Joined {userProfile.joined}</span>
          </div>
        </div>
        
        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-number">{userProfile.posts}</div>
            <div className="stat-label">Posts</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{userProfile.followers}</div>
            <div className="stat-label">Followers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{userProfile.following}</div>
            <div className="stat-label">Following</div>
          </div>
        </div>
        
        <button className="edit-profile-btn">
          <Edit size={16} />
          Edit Profile
        </button>
      </div>
      
      <div className="profile-tabs">
        <button className="profile-tab active">My Posts</button>
        <button className="profile-tab">Bookmarked</button>
        <button className="profile-tab">Events</button>
      </div>
      
      <div className="profile-content">
        {posts.slice(0, 2).map(post => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );

  const SettingsScreen = () => (
    <div className="settings-screen">
      <div className="settings-header">
        <button className="back-btn" onClick={() => setShowSettings(false)}>
          ← Back
        </button>
        <h2>Settings</h2>
        <div style={{width: '40px'}}></div>
      </div>
      
      <div className="settings-content">
        <div className="settings-section">
          <h3 className="settings-section-title">Account</h3>
          <button className="settings-item">
            <User size={20} />
            <span>Edit Profile</span>
            <ChevronRight size={20} />
          </button>
          <button className="settings-item">
            <Lock size={20} />
            <span>Privacy & Security</span>
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="settings-section">
          <h3 className="settings-section-title">Preferences</h3>
          <button className="settings-item">
            <Bell size={20} />
            <span>Notifications</span>
            <ChevronRight size={20} />
          </button>
          <button className="settings-item">
            <MapPin size={20} />
            <span>Location Services</span>
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="settings-section">
          <h3 className="settings-section-title">Support</h3>
          <button className="settings-item">
            <HelpCircle size={20} />
            <span>Help & Support</span>
            <ChevronRight size={20} />
          </button>
          <button className="settings-item">
            <BookOpen size={20} />
            <span>About Ummah Connect</span>
            <ChevronRight size={20} />
          </button>
        </div>
        
        <button className="logout-btn">
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );

  const FilterMenu = () => (
    <div className="filter-menu">
      <button 
        className={`filter-option ${eventFilter === 'all' ? 'active' : ''}`}
        onClick={() => {
          setEventFilter('all');
          setShowFilterMenu(false);
        }}
      >
        All Events
      </button>
      <button 
        className={`filter-option ${eventFilter === 'prayer' ? 'active' : ''}`}
        onClick={() => {
          setEventFilter('prayer');
          setShowFilterMenu(false);
        }}
      >
        Prayer
      </button>
      <button 
        className={`filter-option ${eventFilter === 'lecture' ? 'active' : ''}`}
        onClick={() => {
          setEventFilter('lecture');
          setShowFilterMenu(false);
        }}
      >
        Lectures
      </button>
      <button 
        className={`filter-option ${eventFilter === 'youth' ? 'active' : ''}`}
        onClick={() => {
          setEventFilter('youth');
          setShowFilterMenu(false);
        }}
      >
        Youth
      </button>
      <button 
        className={`filter-option ${eventFilter === 'sisters' ? 'active' : ''}`}
        onClick={() => {
          setEventFilter('sisters');
          setShowFilterMenu(false);
        }}
      >
        Sisters
      </button>
      <button 
        className={`filter-option ${eventFilter === 'community' ? 'active' : ''}`}
        onClick={() => {
          setEventFilter('community');
          setShowFilterMenu(false);
        }}
      >
        Community
      </button>
    </div>
  );

  if (showProfile) return <ProfileScreen />;
  if (showSettings) return <SettingsScreen />;

  return (
    <div className="app-container">
      <div className="app-header">
        <div className="header-top">
          <div className="app-logo">Ummah Connect</div>
          <button className="nav-btn active" onClick={() => setShowProfile(true)}>
            <User size={24} />
          </button>
        </div>
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Search for events, lectures..." />
        </div>
      </div>

      <div className="tab-nav">
        <button 
          className={`tab-button ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={18} />
          Feed
        </button>
        <button 
          className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          <Calendar size={18} />
          Events
        </button>
        <button 
          className={`tab-button ${activeTab === 'masajid' ? 'active' : ''}`}
          onClick={() => setActiveTab('masajid')}
        >
          <MapPin size={18} />
          Masajid
        </button>
      </div>

      <div className="content-area">
        {activeTab === 'home' && (
          <>
            <div className="section-title">
              <BookOpen size={24} />
              Daily Inspiration
            </div>
            {posts.map(post => <PostCard key={post.id} post={post} />)}
          </>
        )}

        {activeTab === 'events' && (
          <>
            <div className="section-header">
              <div className="section-title">
                <Calendar size={24} />
                Upcoming Events
              </div>
              <button 
                className="filter-btn"
                onClick={() => setShowFilterMenu(!showFilterMenu)}
              >
                <Filter size={20} />
              </button>
            </div>
            
            {showFilterMenu && <FilterMenu />}
            
            <div className="events-grid">
              {filteredEvents.map(event => (
                <EventCard 
                  key={event.id} 
                  event={event}
                  onClick={setSelectedEvent}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === 'masajid' && (
          <>
            <div className="section-title">
              <MapPin size={24} />
              Nearby Masajid
            </div>
            {nearbyMasajid.map(masjid => (
              <MasjidCard key={masjid.id} masjid={masjid} />
            ))}
          </>
        )}
      </div>

      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{fontSize: '20px', fontWeight: '700'}}>{selectedEvent.title}</h2>
              <button className="modal-close" onClick={() => setSelectedEvent(null)}>×</button>
            </div>
            <img 
              src={selectedEvent.image} 
              alt={selectedEvent.title}
              style={{width: '100%', borderRadius: '12px', marginBottom: '16px'}}
            />
            <div style={{marginBottom: '12px'}}>
              <div style={{fontSize: '16px', color: '#667eea', fontWeight: '600', marginBottom: '8px'}}>
                {selectedEvent.masjid}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#666'}}>
                  <Calendar size={16} />
                  <span>{selectedEvent.date}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#666'}}>
                  <Clock size={16} />
                  <span>{selectedEvent.time}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#666'}}>
                  <MapPin size={16} />
                  <span>{selectedEvent.location}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#666'}}>
                  <Users size={16} />
                  <span>{selectedEvent.attendees} people attending</span>
                </div>
              </div>
            </div>
            <button className="rsvp-button">RSVP to Event</button>
          </div>
        </div>
      )}

      {showCreatePost && <CreatePostModal />}

      <button className="fab" onClick={() => setShowCreatePost(true)}>
        <Plus size={28} />
      </button>

      <div className="bottom-nav">
        <button 
          className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={24} />
          <span className="nav-label">Home</span>
        </button>
        <button 
          className={`nav-btn ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          <Calendar size={24} />
          <span className="nav-label">Events</span>
        </button>
        <button 
          className={`nav-btn ${activeTab === 'masajid' ? 'active' : ''}`}
          onClick={() => setActiveTab('masajid')}
        >
          <MapPin size={24} />
          <span className="nav-label">Masajid</span>
        </button>
      </div>
    </div>
  );
}

export default App;