const { Notification, User } = require('../models');
const emailService = require('./emailService');
const { NOTIFICATION_TYPES } = require('../config/constants');

class NotificationService {
  /**
   * Send notification to user
   */
  async sendNotification(userId, notificationData) {
    const { type, title, message, relatedEntityId, relatedEntityType } = notificationData;

    // Create in-app notification
    const notification = await Notification.create({
      userId,
      type,
      title,
      message,
      relatedEntityId,
      relatedEntityType,
      isRead: false
    });

    // Get user details
    const user = await User.findByPk(userId);

    // Send email notification
    try {
      await this.sendEmailNotification(user.email, type, {
        title,
        message,
        userName: user.name
      });
    } catch (error) {
      console.error('Error sending email notification:', error);
    }

    // TODO: Send SMS notification for critical events
    // await this.sendSMSNotification(user.phoneNumber, message);

    return notification;
  }

  /**
   * Send email notification based on type
   */
  async sendEmailNotification(email, type, data) {
    const emailTemplates = {
      [NOTIFICATION_TYPES.SESSION_REQUEST]: {
        subject: 'New Session Request',
        template: 'sessionRequest'
      },
      [NOTIFICATION_TYPES.SESSION_CONFIRMED]: {
        subject: 'Session Confirmed',
        template: 'sessionConfirmed'
      },
      [NOTIFICATION_TYPES.SESSION_COMPLETED]: {
        subject: 'Session Completed',
        template: 'sessionCompleted'
      },
      [NOTIFICATION_TYPES.PAYMENT_RECEIVED]: {
        subject: 'Payment Received',
        template: 'paymentReceived'
      },
      [NOTIFICATION_TYPES.PAYMENT_RELEASED]: {
        subject: 'Payment Released',
        template: 'paymentReleased'
      },
      [NOTIFICATION_TYPES.NEW_RATING]: {
        subject: 'New Rating Received',
        template: 'newRating'
      },
      [NOTIFICATION_TYPES.COMPETITION_WON]: {
        subject: 'Congratulations! You Won a Competition',
        template: 'competitionWon'
      },
      [NOTIFICATION_TYPES.NEW_RECOMMENDATION]: {
        subject: 'New Tutor Recommendation',
        template: 'newRecommendation'
      }
    };

    const emailConfig = emailTemplates[type];
    if (!emailConfig) {
      console.warn(`No email template for notification type: ${type}`);
      return;
    }

    await emailService.sendEmail({
      to: email,
      subject: emailConfig.subject,
      template: emailConfig.template,
      data
    });
  }

  /**
   * Get user notifications
   */
  async getUserNotifications(userId, filters = {}) {
    const where = { userId };
    
    if (filters.isRead !== undefined) {
      where.isRead = filters.isRead;
    }

    if (filters.type) {
      where.type = filters.type;
    }

    const notifications = await Notification.findAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: filters.limit || 50
    });

    return notifications;
  }

  /**
   * Mark notification as read
   */
  async markAsRead(notificationId, userId) {
    const notification = await Notification.findOne({
      where: { id: notificationId, userId }
    });

    if (!notification) {
      throw new Error('Notification not found');
    }

    await notification.update({ isRead: true });
    return notification;
  }

  /**
   * Mark all notifications as read
   */
  async markAllAsRead(userId) {
    await Notification.update(
      { isRead: true },
      { where: { userId, isRead: false } }
    );
  }

  /**
   * Get unread count
   */
  async getUnreadCount(userId) {
    const count = await Notification.count({
      where: { userId, isRead: false }
    });
    return count;
  }

  /**
   * Delete notification
   */
  async deleteNotification(notificationId, userId) {
    const notification = await Notification.findOne({
      where: { id: notificationId, userId }
    });

    if (!notification) {
      throw new Error('Notification not found');
    }

    await notification.destroy();
  }

  /**
   * Send bulk notifications
   */
  async sendBulkNotifications(userIds, notificationData) {
    const notifications = await Promise.all(
      userIds.map(userId => this.sendNotification(userId, notificationData))
    );
    return notifications;
  }
}

module.exports = new NotificationService();
