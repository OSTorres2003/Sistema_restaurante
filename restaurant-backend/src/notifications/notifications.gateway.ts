import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

import { Notification } from './notification.entity';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class NotificationsGateway {
  @WebSocketServer()
  server: Server;

  emitToAll(notification: Notification) {
    this.server.emit('notification', notification);
  }

  emitToWaiters(notification: Notification) {
    this.server.emit('waiter_notification', notification);
  }

  emitToChefs(notification: Notification) {
    this.server.emit('chef_notification', notification);
  }
}
