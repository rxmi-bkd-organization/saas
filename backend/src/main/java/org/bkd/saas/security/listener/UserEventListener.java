package org.bkd.saas.security.listener;

import lombok.RequiredArgsConstructor;
import org.bkd.saas.security.service.SessionService;
import org.bkd.saas.user.event.UserCreatedEvent;
import org.bkd.saas.user.event.UserPasswordUpdatedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UserEventListener {

  private final SessionService sessionService;

  @EventListener
  public void onUserCreatedEvent(UserCreatedEvent event) {
  }

  @EventListener
  public void onUserPasswordUpdatedEvent(UserPasswordUpdatedEvent event) {
    if (event.currentSessionId() == null) {
      sessionService.deleteAllSessions(event.userId());
    }
    else {
      sessionService.deleteOtherSessions(event.userId(), event.currentSessionId());
    }
  }
}
