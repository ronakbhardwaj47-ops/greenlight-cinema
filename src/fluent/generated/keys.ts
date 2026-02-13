import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '2c309f8f709f410fbdb64be1f8a78397'
                    }
                    'greenlight-cinema': {
                        table: 'sys_ui_page'
                        id: 'a820421a69da4d26b368298bc03268cb'
                    }
                    'incident-manager-page': {
                        table: 'sys_ui_page'
                        id: 'd6fb1de61db64307aea1d1c1e4a4d292'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '5d326b22f76b4689a7142e9d7aaebe58'
                    }
                    'x_clte2_cinema_app/main': {
                        table: 'sys_ux_lib_asset'
                        id: '87a801b283244fe6958f326e2265ed12'
                    }
                    'x_clte2_cinema_app/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '7c0842bac93b4d4892631e69c819033d'
                    }
                }
            }
        }
    }
}
