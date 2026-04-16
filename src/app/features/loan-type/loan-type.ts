import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConsentDialog } from '../../shared/components/consent-dialog/consent-dialog';
import { CommonModule } from '@angular/common';
import { PanDialog } from '../../shared/components/pan-dialog/pan-dialog';
import { SbiCustomerDialog } from '../../shared/components/sbi-customer-dialog/sbi-customer-dialog';


@Component({
  selector: 'app-loan-type',
  imports: [CommonModule],
  templateUrl: './loan-type.html',
  styleUrl: './loan-type.css',
})
export class LoanType {
  constructor(private dialog: MatDialog) { }

  applyNow(loan: any) {

    // Step 1: Open Consent
    const consentRef = this.dialog.open(ConsentDialog, {
      width: '500px',
      disableClose: true
    });

    consentRef.afterClosed().subscribe(consent => {

      if (consent) {

        // Step 2: Open PAN Dialog
        const panRef = this.dialog.open(PanDialog, {
          disableClose: true
        });

        panRef.afterClosed().subscribe(pan => {

          if (pan) {
            // Step 3: SBI Customer
            const sbiRef = this.dialog.open(SbiCustomerDialog, {
              disableClose: true
            });

            // 👉 Next step (API / navigation)
            sbiRef.afterClosed().subscribe(result => {
              if (result) {
                console.log('Final Result:', {
                  consent,
                  pan,
                  sbiCustomer: result
                });
                // Here you can make an API call or navigate to another page based on the result
              }
            });
          }
        });
      }
    });
  }








  loanTypes = [
    {
      icon: '🏢',
      title: 'MSME Loan',
      description: 'Loan Application Above INR 10 Lakhs'
    },
    {
      icon: '₹',
      title: 'Mudra Loan',
      description: 'Loan up to INR 10 Lakhs'
    },
    {
      icon: '₹',
      title: 'SME Finance For CA Firms',
      description: 'Loan up to INR 1 Crore'
    },
    {
      icon: '🏢',
      title: 'MSME Loan',
      description: 'In-principal Approval up to INR 5 Crore'
    },
    {
      icon: '🚚',
      title: 'Commercial Vehicle Loan',
      description: 'Loan up to INR 5 Crore'
    }
  ];

}
