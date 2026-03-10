import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

let stompClient = null;
let connected = false;

export function subscribeRegistrations(onMessage) {
  if (!stompClient || !connected) {
    const sock = new SockJS('/ws');
    stompClient = Stomp.over(sock);
    stompClient.debug = () => {};
    stompClient.connect({}, () => {
      connected = true;
      stompClient.subscribe('/topic/registrations', (msg) => {
        try {
          const data = JSON.parse(msg.body);
          onMessage && onMessage(data);
        } catch (e) {
          console.error('WS parse error', e);
        }
      });
    });
  } else {
    const sub = stompClient.subscribe('/topic/registrations', (msg) => {
      try {
        const data = JSON.parse(msg.body);
        onMessage && onMessage(data);
      } catch (e) {
        console.error('WS parse error', e);
      }
    });
    return () => sub.unsubscribe();
  }

  return () => {
    // simplistic unsubscribe
  };
}

