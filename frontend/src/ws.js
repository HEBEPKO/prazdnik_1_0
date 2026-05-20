import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

let stompClient = null;
let connected = false;
let connectPromise = null;

function ensureConnected() {
  if (connected && stompClient) {
    return Promise.resolve();
  }
  if (connectPromise) {
    return connectPromise;
  }

  connectPromise = new Promise((resolve, reject) => {
    const sock = new SockJS('/ws');
    stompClient = Stomp.over(sock);
    stompClient.debug = () => {};
    stompClient.connect(
      {},
      () => {
        connected = true;
        resolve();
      },
      (err) => {
        connectPromise = null;
        reject(err);
      }
    );
  });

  return connectPromise;
}

export function subscribeRegistrations(onMessage) {
  let subscription = null;
  let cancelled = false;

  ensureConnected()
    .then(() => {
      if (cancelled) return;
      subscription = stompClient.subscribe('/topic/registrations', (msg) => {
        try {
          const data = JSON.parse(msg.body);
          onMessage?.(data);
        } catch (e) {
          console.error('WS parse error', e);
        }
      });
    })
    .catch((e) => console.error('WS connect error', e));

  return () => {
    cancelled = true;
    subscription?.unsubscribe();
  };
}
