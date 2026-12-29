<?php

const MMW_SITE = 'solventlesslaminationmachines.com';

const MMW_MAIL_FROM = 'noreply@solventlesslaminationmachines.com';

const MMW_MAIL_FROM_NAME = 'Enquiry - solventlesslaminationmachines.com';


// Enquiry in teeno email addresses par jayegi
const MMW_MAIL_TO = [
    'info@mohindraroto.com',
    'second@example.com',
    'second@example.com',
];


// Google Apps Script link (see scripts/google-mail-relay.gs). Empty: the server's own mail is used.
const MMW_GOOGLE_RELAY_URL = '';

// Must match KEY in scripts/google-mail-relay.gs (only used when the URL is set)
const MMW_GOOGLE_RELAY_SECRET = 'PUT-YOUR-OWN-KEY-HERE';
