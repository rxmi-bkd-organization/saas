import { Component } from '@angular/core';
import { ChangePassword } from './screens/change-password/change-password';
import { DeleteAccount } from './screens/delete-account/delete-account';
import { IphoneFrame } from './iphone-frame/iphone-frame';
import { ForgotPassword } from './screens/forgot-password/forgot-password';
import { Home } from './screens/home/home';
import { OutOfLives } from './screens/out-of-lives/out-of-lives';
import { Language } from './screens/language/language';
import { Profile } from './screens/profile/profile';
import { SignIn } from './screens/sign-in/sign-in';
import { SignUp } from './screens/sign-up/sign-up';
import { Step } from './screens/step/step';
import { StepComplete } from './screens/step-complete/step-complete';
import { Splash } from './screens/splash/splash';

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
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
