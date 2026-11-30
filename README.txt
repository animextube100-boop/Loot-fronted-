LOOTVault V2 frontend update — STORM-style transaction hash submission

The payment modal now:
- requests a payment session from POST /create-payment;
- displays the amount, backend-provided receiving address, and 4-minute countdown;
- accepts a transaction hash from the user's TON wallet/explorer;
- submits it to POST /verify-payment for admin review;
- retrieves approval state from POST /payment-status.

This is a frontend source update. The adapted backend in LOOTVault_V2_payment_hash_backend.zip must be deployed and configured before this can work live.
The current HTML still contains other incomplete app integrations (account, withdrawal, contest, and entitlement syncing). This update does not claim those are complete.
