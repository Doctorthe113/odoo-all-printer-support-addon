# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.


{
    'name': 'POS Self Order Printer',
    'version': '1.1',
    'category': 'Sales/Point of Sale',
    'sequence': 6,
    'summary': 'Sends order data to a web server from PoS Kiosk so you can use any printer',
    'description': "Sends order data to a web server from PoS Kiosk so you can use any printer. Setup a flask server at localhost:10113 to receive (POST Json) data from the PoS Kiosk",
    'depends': ['pos_self_order'],
    'installable': True,
    'assets': {
        'pos_self_order.assets': [
            'pos_self_order_print/static/src/**/*',
        ],
    },
    'license': 'LGPL-3',
}