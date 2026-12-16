
#include <stdio.h>
#include <string.h>
#include "recharge.h"

void processRecharge()
{
    char mobile[11];
    int operatorChoice, planChoice;
    int amount = 0;

    printf("\n========== MOBILE RECHARGE ==========\n");

    printf("\nEnter 10-digit mobile number: ");
    scanf("%10s", mobile);

    if (strlen(mobile) != 10 ||
        mobile[0] < '6' || mobile[0] > '9')
    {
        printf("\nInvalid mobile number!\n");
        return;
    }

    printf("\nSelect Operator:");
    printf("\n1. Jio");
    printf("\n2. Airtel");
    printf("\n3. Vi");
    printf("\n4. BSNL");

    printf("\nEnter operator choice: ");
    scanf("%d", &operatorChoice);

    if (operatorChoice < 1 || operatorChoice > 4)
    {
        printf("\nInvalid operator!\n");
        return;
    }

    printf("\nSelect Recharge Plan:");
    printf("\n1. Rs. 199 - Basic Plan");
    printf("\n2. Rs. 299 - Standard Plan");
    printf("\n3. Rs. 399 - Premium Plan");

    printf("\nEnter plan choice: ");
    scanf("%d", &planChoice);

    switch (planChoice)
    {
        case 1:
            amount = 199;
            break;

        case 2:
            amount = 299;
            break;

        case 3:
            amount = 399;
            break;

        default:
            printf("\nInvalid plan!\n");
            return;
    }

    printf("\n====================================");
    printf("\n       RECHARGE SUCCESSFUL");
    printf("\n====================================");
    printf("\nMobile Number : %s", mobile);
    printf("\nAmount        : Rs. %d", amount);
    printf("\nStatus        : Successful");
    printf("\n====================================\n");
}
