import { useEffect, useRef } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

export function useWebSocket(onRegistration) {
  const stompRef = useRef(null);

  useEffect(() => {
    const sock = new SockJS('/ws');
    const stomp = Stomp.over(sock);
    stompRef.current = stomp;
    stomp.debug = () => {};

    stomp.connect({}, () => {
      stomp.subscribe('/topic/registrations', (msg) => {
        try {
          const data = JSON.parse(msg.body);
          onRegistration && onRegistration(data);
        } catch (e) {
          console.error('WS parse error', e);
        }
      });
    });

    return () => {
      if (stompRef.current && stompRef.current.connected) {
        stompRef.current.disconnect();
      }
    };
  }, [onRegistration]);
}

