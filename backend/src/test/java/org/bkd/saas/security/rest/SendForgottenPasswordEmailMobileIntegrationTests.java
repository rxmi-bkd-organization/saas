package org.bkd.saas.security.rest;

import static org.assertj.core.api.Assertions.assertThat;
import static org.bkd.saas.security.rest.Routes.MOBILE_SEND_FORGOTTEN_PASSWORD_EMAIL_ENDPOINT;
import static org.bkd.saas.security.rest.SecurityAssertions.assertSendForgottenPasswordEmailOk;
import static org.bkd.saas.shared.rest.SharedAssertions.assertKo;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.clearInvocations;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import org.bkd.saas.AbstractIntegrationTest;
import org.bkd.saas.notification.dto.ChannelEnum;
import org.bkd.saas.notification.dto.NotificationDto;
import org.bkd.saas.notification.service.NotificationService;
import org.bkd.saas.security.rest.request.ForgotPasswordRequest;
import org.bkd.saas.shared.dto.ErrorDto;
import org.bkd.saas.user.db.UserRepository;
import org.bkd.saas.user.exception.UserNotFoundException;
import org.bkd.saas.user.rest.request.CreateUserRequest;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.bean.override.mockito.MockitoSpyBean;

class SendForgottenPasswordEmailMobileIntegrationTests extends AbstractIntegrationTest {
  private static final String EMAIL = "forgotten-password-mobile@example.com";
  private static final String UNKNOWN_EMAIL = "unknown-mobile@example.com";
  private static final String PASSWORD = "password123";
  private static final String TOKEN_PARAM = "/reset-password?token=";

  @Autowired
  private UserRepository userRepository;

  @MockitoSpyBean
  private NotificationService notificationService;

  @BeforeEach
  void beforeEach() {
    CreateUserRequest request = new CreateUserRequest(EMAIL, PASSWORD);
    userClient.createUserOk(request);
    clearInvocations(notificationService);
  }

  @AfterEach
  void afterEach() {
    userRepository.deleteAll();
  }

  @Test
  void shouldReturn204AndSendResetPasswordEmail_whenUserExists() {
    ForgotPasswordRequest request = new ForgotPasswordRequest(EMAIL);
    ResponseEntity<Void> response = securityClient.sendForgottenPasswordEmailMobileOk(request);
    assertSendForgottenPasswordEmailOk(response);

    ArgumentCaptor<NotificationDto> captor = ArgumentCaptor.forClass(NotificationDto.class);
    verify(notificationService).sendNotification(eq(ChannelEnum.EMAIL), captor.capture());
    assertThat(captor.getValue().recipient()).isEqualTo(EMAIL);
    assertThat(captor.getValue().body()).contains(TOKEN_PARAM);
  }

  @Test
  void shouldReturn404AndSendNothing_whenEmailIsUnknown() {
    ForgotPasswordRequest request = new ForgotPasswordRequest(UNKNOWN_EMAIL);
    ResponseEntity<ErrorDto> response = securityClient.sendForgottenPasswordEmailMobileKo(request);

    assertKo(response,
             HttpStatus.NOT_FOUND,
             MOBILE_SEND_FORGOTTEN_PASSWORD_EMAIL_ENDPOINT,
             UserNotFoundException.ERROR_MSG + UNKNOWN_EMAIL);

    verify(notificationService, never()).sendNotification(any(ChannelEnum.class), any());
  }

  @ParameterizedTest
  @NullAndEmptySource
  @ValueSource(strings = {" ", "not-an-email", "foo@"})
  void shouldReturn400_whenEmailIsInvalid(String email) {
    ForgotPasswordRequest request = new ForgotPasswordRequest(email);
    ResponseEntity<ErrorDto> response = securityClient.sendForgottenPasswordEmailMobileKo(request);
    assertKo(response, HttpStatus.BAD_REQUEST, MOBILE_SEND_FORGOTTEN_PASSWORD_EMAIL_ENDPOINT);
  }
}
