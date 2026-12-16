
#include <stdio.h>
#include "recharge.h"

int main()
{
    int choice;

    printf("\n====================================\n");
    printf("       QUICKRECHARGE SYSTEM\n");
    printf("====================================\n");

    printf("\n1. Mobile Recharge");
    printf("\n2. Exit");

    printf("\n\nEnter your choice: ");
    scanf("%d", &choice);

    switch (choice)
    {
        case 1:
            processRecharge();
            break;

        case 2:
            printf("\nThank you for using QuickRecharge!\n");
            break;

        default:
            printf("\nInvalid choice!\n");
    }

    return 0;
}
