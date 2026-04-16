import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { Login } from './features/authDetails/login/login';
import { Register } from './features/authDetails/register/register';
import { VerifyOTP } from './features/authDetails/verify-otp/verify-otp';
import { ChangeMobileNumber } from './features/authDetails/change-mobile-number/change-mobile-number';
import { ChangeEmail } from './features/authDetails/change-email/change-email';
import { ChangePassword } from './features/authDetails/change-password/change-password';

export const routes: Routes = [
  { path: 'login', component: Login, pathMatch: 'full' },
  { path: 'register', component: Register, pathMatch: 'full' },
  { path: 'verify-otp', component: VerifyOTP, pathMatch: 'full' },
  { path: 'change-mobile-number', component: ChangeMobileNumber, pathMatch: 'full' },
  { path: 'change-email', component: ChangeEmail, pathMatch: 'full' },
  { path: 'change-password', component: ChangePassword, pathMatch: 'full' },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'loan-type',
        loadComponent: () =>
          import('./features/loan-type/loan-type').then(m => m.LoanType)
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/users.component').then(m => m.UsersComponent)
      },
      {
        path: 'loans',
        loadComponent: () =>
          import('./features/loans-create-profile/loans-create-profile').then(m => m.LoansCreateProfile)
      },
      {
        path: 'loan-dashboard',
        loadComponent: () =>
          import('./features/dashboard/loan-application-dashboard/loan-application-dashboard')
            .then(m => m.LoanApplicationDashboard)
      },
      {
        path: 'basic-info',
        loadComponent: () =>
          import('./features/AllComponents/basic-info/basic-info').then(m => m.BasicInfo)
      },
      {
        path: 'gstin-verification',
        loadComponent: () =>
          import('./features/gstin-verification/gstin-verification')
            .then(m => m.GstinVerificationComponent)
      },
      {
        path: 'gst-missing-data',
        loadComponent: () =>
          import('./features/gst-missing-data/gst-missing-data')
            .then(m => m.GstMissingDataComponent)
      },
      {
        path: 'itr-details',
        loadComponent: () =>
          import('./features/itr-details/itr-details').then(m => m.ItrDetailsComponent)
      },
      {
        path: 'bank-details',
        loadComponent: () =>
          import('./features/bank-details/bank-details').then(m => m.BankDetailsComponent)
      },
      {
        path: 'key-person',
        loadComponent: () =>
          import('./features/key-person-details/key-person-details')
            .then(m => m.KeyPersonDetailsComponent)
      },
      {
        path: 'related-parties',
        loadComponent: () =>
          import('./features/AllComponents/related-parties-dialog/related-parties-dialog')
            .then(m => m.RelatedPartiesDialog)
      },
      {
        path: 'add-associate-concern',
        loadComponent: () =>
          import('./features/AllComponents/add-associate-concern/add-associate-concern')
            .then(m => m.AddAssociateConcern)
      },
      {
        path: 'associate-form',
        loadComponent: () =>
          import('./features/AllComponents/associate-form/associate-form')
            .then(m => m.AssociateForm)
      },
      {
        path: 'one-form',
        loadComponent: () =>
          import('./features/AllComponents/one-form/one-form')
            .then(m => m.OneForm)
      },
      {
        path: 'upload-doc',
        loadComponent: () =>
          import('./features/AllComponents/upload-document/upload-document')
            .then(m => m.UploadDocument)
      },
      {
        path: '',
        redirectTo: 'loan-type',
        pathMatch: 'full'
      },
      {
        path: '**',
        redirectTo: 'loan-type'
      },
    ]
  },

];