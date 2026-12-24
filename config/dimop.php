<?php
return [
    'enabled'=>base_path()==='/home/hostinger/web/pikft.hu/public_html' && env('DIMOP_CRM_ENABLED',false)===true,
    'credentials'=>'/home/hostinger/dimop-dev/webshop-auth.json',
    'private'=>dirname(base_path()).'/private/dimop',
];
