import { Component } from '@angular/core';
import { AgeRange } from '../../screens/age-range/age-range';
import { Commitment } from '../../screens/commitment/commitment';
import { DailyGoal } from '../../screens/daily-goal/daily-goal';
import { FirstName } from '../../screens/first-name/first-name';
import { FirstTopic } from '../../screens/first-topic/first-topic';
import { Gender } from '../../screens/gender/gender';
import { GoalMotivation } from '../../screens/goal-motivation/goal-motivation';
import { Interests } from '../../screens/interests/interests';
import { IphoneFrame } from '../../iphone-frame/iphone-frame';
import { KnowledgeLevel } from '../../screens/knowledge-level/knowledge-level';
import { PlanReady } from '../../screens/plan-ready/plan-ready';
import { Reminder } from '../../screens/reminder/reminder';
import { SocialProofResults } from '../../screens/social-proof-results/social-proof-results';
import { SocialProofReviews } from '../../screens/social-proof-reviews/social-proof-reviews';
import { Welcome } from '../../screens/welcome/welcome';

/** Gallery of the onboarding screens. */
@Component({
  imports: [
    AgeRange,
    Commitment,
    DailyGoal,
    FirstName,
    FirstTopic,
    Gender,
    GoalMotivation,
    Interests,
    IphoneFrame,
    KnowledgeLevel,
    PlanReady,
    Reminder,
    SocialProofResults,
    SocialProofReviews,
    Welcome,
  ],
  selector: 'app-onboarding-gallery',
  templateUrl: './onboarding.html',
})
export class OnboardingGallery {}
