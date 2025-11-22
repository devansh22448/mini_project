import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { collection, query, where, orderBy, getDocs, doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase.js/config";
import { Bell, MessageCircle, ThumbsUp, UserPlus, X, CheckCircle2, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function NotificationMenu({ open, onClose }) {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Only load notifications when menu is open and user is logged in
    if (!open || !currentUser) {
      setLoading(false);
      return;
    }

    let unsubscribe = null;
    let mounted = true;
    
    const loadNotifications = async () => {
      if (!mounted) return;
      
      setLoading(true);
      setError(null);

      try {
        // Query notifications for the current user
        // Start with simple query that doesn't require index
        const notificationsRef = collection(db, "notifications");
        const q = query(
          notificationsRef,
          where("userId", "==", currentUser.uid)
        );

        unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            if (!mounted) return;
            
            try {
              if (snapshot.empty) {
                setNotifications([]);
                setLoading(false);
                return;
              }
              
              const notificationsData = snapshot.docs.map((doc) => {
                try {
                  return {
                    id: doc.id,
                    ...doc.data(),
                  };
                } catch (docErr) {
                  console.warn("Error processing notification doc:", docErr);
                  return null;
                }
              }).filter(Boolean);
              
              // Sort manually by createdAt if available
              notificationsData.sort((a, b) => {
                try {
                  const aTime = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 
                               a.createdAt ? new Date(a.createdAt).getTime() : 0;
                  const bTime = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 
                               b.createdAt ? new Date(b.createdAt).getTime() : 0;
                  return bTime - aTime;
                } catch {
                  return 0;
                }
              });
              
              setNotifications(notificationsData);
              setLoading(false);
            } catch (mapErr) {
              console.error("Error processing notifications:", mapErr);
              if (mounted) {
                setNotifications([]);
                setLoading(false);
              }
            }
          },
          (err) => {
            if (!mounted) return;
            
            console.warn("Notifications query error (this is okay if collection doesn't exist yet):", err);
            // Silently handle all errors - empty state is fine
            setNotifications([]);
            setLoading(false);
          }
        );
      } catch (err) {
        console.warn("Error setting up notifications (this is okay):", err);
        if (mounted) {
          setNotifications([]);
          setLoading(false);
        }
      }
    };

    loadNotifications();

    return () => {
      mounted = false;
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (unsubErr) {
          // Ignore unsubscribe errors
        }
      }
    };
  }, [open, currentUser]);

  const markAsRead = async (notificationId) => {
    try {
      const notificationRef = doc(db, "notifications", notificationId);
      await updateDoc(notificationRef, {
        read: true,
        readAt: new Date(),
      });
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  const markAllAsRead = async () => {
    try {
      const unreadNotifications = notifications.filter((n) => !n.read);
      await Promise.all(
        unreadNotifications.map((n) => markAsRead(n.id))
      );
    } catch (err) {
      console.error("Error marking all notifications as read:", err);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "answer":
        return MessageCircle;
      case "upvote":
        return ThumbsUp;
      case "follow":
        return UserPlus;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "answer":
        return "text-blue-500 bg-blue-50";
      case "upvote":
        return "text-green-500 bg-green-50";
      case "follow":
        return "text-purple-500 bg-purple-50";
      default:
        return "text-askit-red bg-red-50";
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "Just now";
    try {
      let date;
      if (timestamp.toDate) {
        date = timestamp.toDate();
      } else if (timestamp instanceof Date) {
        date = timestamp;
      } else if (typeof timestamp === 'string' || typeof timestamp === 'number') {
        date = new Date(timestamp);
      } else {
        return "Just now";
      }
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return "Just now";
      }
      
      // Use date-fns if available, otherwise fallback to simple format
      try {
        if (typeof formatDistanceToNow === 'function') {
          return formatDistanceToNow(date, { addSuffix: true });
        }
      } catch (dateFnsErr) {
        console.warn("date-fns formatDistanceToNow failed, using fallback:", dateFnsErr);
      }
      
      // Fallback: simple time ago calculation
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);
      
      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      return date.toLocaleDateString();
    } catch (err) {
      console.warn("Error formatting timestamp:", err);
      return "Just now";
    }
  };

  if (!open) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-96 max-w-sm rounded-2xl bg-white shadow-2xl ring-1 ring-gray-100 overflow-hidden z-50 animate-fade-slide"
      style={{ transformOrigin: "top right", maxHeight: "calc(100vh - 120px)" }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-askit-red to-red-600 p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            <h4 className="text-base sm:text-lg font-bold">Notifications</h4>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-semibold">
                {unreadCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close notifications"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-xs text-white/90 hover:text-white underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Content */}
      <div className="overflow-y-auto scrollbar-hide" style={{ maxHeight: "calc(100vh - 180px)" }}>
        {loading && (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-askit-red"></div>
            <p className="mt-3 text-sm text-askit-light-text">Loading notifications...</p>
          </div>
        )}

        {error && (
          <div className="p-6 text-center">
            <p className="text-sm text-red-600 mb-2">{error}</p>
            <p className="text-xs text-askit-light-text">Please try again later</p>
          </div>
        )}

        {!loading && !error && notifications.length === 0 && (
          <div className="p-8 text-center">
            <Bell className="w-12 h-12 text-askit-light-text mx-auto mb-3 opacity-50" />
            <p className="text-sm font-semibold text-askit-text mb-1">No notifications yet</p>
            <p className="text-xs text-askit-light-text">
              You'll see notifications here when someone interacts with your content
            </p>
          </div>
        )}

        {!loading && !error && notifications.length > 0 && (
          <div className="divide-y divide-askit-dark-cream">
            {notifications.map((notification) => {
              const Icon = getNotificationIcon(notification.type);
              const isUnread = !notification.read;

              return (
                <Link
                  key={notification.id}
                  to={notification.link || "#"}
                  onClick={() => {
                    if (isUnread) {
                      markAsRead(notification.id);
                    }
                    if (onClose) onClose();
                  }}
                  className={`block p-4 hover:bg-askit-cream transition-colors ${
                    isUnread ? "bg-blue-50/50" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${getNotificationColor(
                        notification.type
                      )}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-askit-text font-medium leading-snug">
                        {notification.message || "New notification"}
                      </p>
                      <p className="text-xs text-askit-light-text mt-1">
                        {formatTimestamp(notification.createdAt)}
                      </p>
                    </div>

                    {/* Unread Indicator */}
                    {isUnread && (
                      <div className="flex-shrink-0 w-2 h-2 bg-askit-red rounded-full mt-2" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      {!loading && !error && notifications.length > 0 && (
        <div className="border-t border-askit-dark-cream p-3 text-center">
          <Link
            to="/notifications"
            className="text-xs text-askit-red font-semibold hover:underline"
            onClick={onClose}
          >
            View all notifications
          </Link>
        </div>
      )}
    </div>
  );
}
