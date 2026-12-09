import { Component } from '@angular/core';
import { ChangePassword } from '../../screens/change-password/change-password';
import { DeleteAccount } from '../../screens/delete-account/delete-account';
import { ForgotPassword } from '../../screens/forgot-password/forgot-password';
import { Home } from '../../screens/home/home';
import { IphoneFrame } from '../../iphone-frame/iphone-frame';
import { Language } from '../../screens/language/language';
import { OutOfLives } from '../../screens/out-of-lives/out-of-lives';
import { Profile } from '../../screens/profile/profile';
import { SignIn } from '../../screens/sign-in/sign-in';
import { SignUp } from '../../screens/sign-up/sign-up';
import { Splash } from '../../screens/splash/splash';
import { Step } from '../../screens/step/step';
import { StepComplete } from '../../screens/step-complete/step-complete';

/** Gallery of every app screen. */
@Component({
  imports: [
    ChangePassword,
    DeleteAccount,
    ForgotPassword,
    Home,
    IphoneFrame,
    Language,
    OutOfLives,
    Profile,
    SignIn,
    SignUp,
    Splash,
    Step,
    StepComplete,
  ],
  selector: 'app-application-gallery',
  templateUrl: './application.html',
})
export class ApplicationGallery {}
