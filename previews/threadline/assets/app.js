var $h=Object.defineProperty;var tu=(i,t,e)=>t in i?$h(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var xr=(i,t,e)=>tu(i,typeof t!="symbol"?t+"":t,e);var Oc="data:image/webp;base64,UklGRtQzAABXRUJQVlA4IMgzAAAwswKdASoABAAEPl0uk0ajpSihJVYomRALiWlu8aCHTk6Okuvcu0TyyXYO+pfHr0px9/M/9TQbSlD4N/6fRx8Z6TW6jCoWou8v8u7pvHqb98fmo97YOHh14MAcd4OO8HHeDjvBx3g47wcd4OO8HHeDjvBx3g47wcd4OO8HHeDjvBx3g47wcd4OO8HHeDjvBx3g47wcd4OO8HHeDjvBx3g47wcbKt5snPTpxRCsA33KAATowJ8HkzATowJ0YE6MCdGBOjAnRgTox/R+H5OB8YAmxcB2VO7WIMF2HGYWgNt21Fk6bDAnLgdICpsKbuc8Ks4axsMCdGBOjAnRgTowJ0YE6LH//NE8ym3mCQgJAyziZcnTikE2jGVmwn8ZRsXMfVuk6cUiQFqNYLxw3E/DdmoH2NfWNhgTowJ0YE6MCdGBOjAnM1BVIoqd2sbEufpRWTkmwwJzjVIkgx1jYYE6MCdGBOjAmVYTpvqYHrmiDSq1XK8hvXGRrYnDgetATnrhG5sH6d4OO8HHeDjvBzNd3s4pD0bASotMgCiGqo3VSQJtvD30x7YIx73mp0BBxALuO3sSAYPkikOhvdZk1TDDfVbc76jzJmdtghd6WdgXmJ67y7LIkXU7tY3esbvWN7YQ4CoBVXarRppd20+srEL8J/sNtQV+JutEM5bhxcx7aCiYQLhJHrYO/++RgxpDbNSj+G13DD+1EcTlkcqOzTJ9FvDQMrqclEJ+6stx67DXCrCzDhw5sqh3HcPfjFMkGfW+xV+CIsbvWN3q2Ylwueu4z/b3P6g4ckYBd4EGzXzLhMd9vhs3P6XDiMJ1CBmGAOeTMTo0SfSUXCivWHe87O0YUDGM2Cq5V3G7Wwb1jYPdFqUZ3ORmMsXZzSiUbfPyC3sW3X/JjIUf1HABNT2ijJI3i1EWN3rG71jd6xu9Y634Azo5aI0inR0Oa/XNrMCBwNd2669gmKC0SjPf1O7WN2gHXQhRAbgvNDiLLbTb6o2ONQQdymKgOf7f58WCG+hNWnGuewdpBUctANgXaWbNaNUmJ26iLG7FsBaw7NpvWN3juuhHLA0Ygkft6L/olDUJ0AC9Y3eqGi5XJSve/4AiL/ZhQj13faTvShBAi+MQBUyn7PAmw47c6hacXkG2O9ouuoixHowKFjpjvz3faLzDJomkTPn+AhwU3NfBx3g47wcdtMJlcdW1zJFAMaXeknC7spQbpWirVMrnl+ecUIylu6b+Jhej8Hsfa6WU5WUcyTDCJ35d2S/vR9UuSN1aeYkfiivk3+mTzACNjyLSSSnzTRLdx4/qJ5soxCpulUF1O7WN3rW/AKlyxsJCXw4L6RY8PLgSam9SLla9cA29iFChbqlIarqRkUgiIDhotEQyF0mwwJ3Kml9N5/wCgdK4JqNqyYj7IoLEiYrkSGn0VE1fQlksxL2+XXY6iLG71h3QNiycUO4bSS15aFibZSIE6KcEFHAG6f0k1cD1mGjNMuPR+3Sb/oXBiYXq6nn3rG71mZX+KiV3Y9mdleZFOoBr6fyeYYJH1ZYFflDuKRAncqtaqGOXCXtnO6eJG4OO8HGycV+XDWjbq6bxWxvCynkDiScInP6GaJo9UVoJLK+XTeVGPyRL0Emjp2O3dyYTesbwl33axu9Y4MSuH9iWf8VGbCVGvbAhmOaAe+EOxnPeFDcoxYw0s7Dktn6dZiAk1nmc/T50RpC9bQzDfYWvZFWaGthiM9moZTw9ge1BB8sPGHGzLGwwJ0YFu3GZh3xkB62mbADEt/ufOoOrVQdFHHHRy5PoldjJxWBpLWQK57Rmz/tG+ZFXFcqFV/itboIgi10wUiZiaIKqZ/2vz6OZbujDNNQw2IBXFSzq/syguPpmlu7R8LVvWafr/VTheF3m886HKA4aWs+qqAtAxfou6v5KWAjdQQa3yxASSL446jJVXDwQP5VulHezQGMMGIYGzEb2TV6IDbTesa1E+GcGfEDg6rXi3zL+/LeROdjaLQhRlu5f8DeFzVCfkSu41hk1S07ZlU7NkeDggfUvE8WiGOWWwTWzeB/nUPiqTK0PilDODpMP2o4Kky6mrtByUGHeliRCl1Q0T1r9Xrt0q1bC7RAMQg7NXPlEpjIYsEhfZdKVAPUqtmXsBmJ+cvZsd9p64bRxChbbfbtMDQN4Y8QwW1inZ4fd4OSbFOcAqrJlaUCfgCFu6k1goceDo1IzpTZPeXEk2fbsVrlvQzauGgOxt3b7dVeeSs1QftXOibgcW7ex1IizIoS5BjGKw40VmwhFOo6sGpXTevN5uulW/2Z05+iS/HL/iHU51GArxu/OyqnRCwQTOkQyApYIS/saRDuXqhQw7yf6LhxSIFkwndJV/cbIKkr7P8OoamcaB48uz1I38CuooZwkfBxsjBnFOpoOyCqoVIs61tY70qVECjC2LP/Tf3p6HR4REFkXzvaR3VzzsqneDjvBx3qOsjFWV7Kpx1YikTsk7soBwS7++AsuYk2y3B6dvzX1tOjAnRgToyFOFD0yqlHXfs/pCLpt5AnRgTova6PFYWk7m9JtlX9oWbnNjPf2jkCgeGlX/w/WpOJJxxYoTi3XBZTdNV8/5TYBSIE6MCYj0rvRjcdzNhrznxIzlcKct3aEyl8jGcC9Dqylm0ZAmgRAnRgMcvWmyggD7qvmAL2BTHVSat3gxjpK28DXSdnbUKrdb58yeyKFtKB9pdJkYSHPsnHcFNy6PgIxoJZi1JzNTJgVqXd2wjp32hpE1SPwEId6oixu9Y3g1P7cmSOsRejSpvc0aaUkMpUe/sTahS335ExgJ0Vn7WMwsXccQDfJ3Im/hpY2FjYXq5POAEfGwj2FYUknqDM5Aa5Hvz1h418sYjeNXvSvVtE97elKPSC2BcYSTbsIIdFIPNvtAypBh6UDEqVyt7rw2Qtdk9xJKVJBlCSw6rebVGXg47wcd4OO0oQYihLUDxdC1s8l3ekYtJ81vOwqdRwVvHfBTRfyTfnMXYOnFIgQ5QQALcMUrNn6mLZm8U1M6pkBfGMbkeuEoiw67cBZw41jd6xu9Y3esbvVDfmR76sLDAXMPbHjjyw9JsMCc0Q5bU304pECdM8nRgTowJ0YE6MCdGBOi9usDDjvBx3g47wcd4OO8HHeDjvBx3g47wcd4OO8HGxusrG71jd6xu8n4EBx3g4+jSCTYYE6MCdGBOjAnRfA4xMhRA/c4qcTJ0g2JgspECdGBOjBIEv+Bsxf2bWadDVpNYksrIuKS6dznTtBZ1c3rqL+N3u43a2DetcNZ2IANsOFH9h3UkVj0CDVW+b33VYs7CAz8Gh4/7cVApECdGBOivJJoSE9sROZxmUcmfn6P+PrFEDTqV6k78GEnvXm0xFxPPeFARLm6wwHnnutHEbDd46RvuroGpAbwCkW4Erl+qrvoffECgz8RstSZL+YS1Jcnkge2B9mT+Di6+wy1GfsFKyy4OO8HHeDe7Sl40tuKVzb7BoaNbLzjzjQD03FD1vMiH20ipOVNDcXrRmuYjztlOgk3xwTBPOE2VZYSW/fDy1xaT2kOfaoLDEn5EWNXchI+3dbcu2qdvLNUr3p8cSbSfKjPEvIWWE/aojxgGqrJARPpvWN3rG71jdi3Nr8hisQ0XjbqttieBslDE4mwgwGIUYsaUcAwidrRw9y7/goK5nKTdAaIgKHMJzCDQJXFcE5ezhZAkpRhoCOlj+C64OdqslQccsnF3w4hicznPELs3esbvWN3rEGO1UuJfQr/+eqmz8X5/FikG2g7hXGaPvGYOO8HHavijr8CUQQwUC9Y2KgAnMT/ak1SD5Ijt8LeP39VWX44TvmNpKi9KMnVTpvWN3rDkzo9u62nKiXycpvWzhm+/GeCi+8N6mp7j/6RxSH03cS9RK2cUFHwwAghUuJCJD2GeIFSbWzvTDa80e8Vjd6xu9Usjw2IoWJFYemDoiwxt1SIE6MCmeNNx8fNtrU3Hp6LRl2UFX28SagiVcjjDulmI6gmNi2e9ToM/6grMtXCDnVhMALPCkU0OqWgNc8Dz8/uzsx17ygzyqbR5WCcbDAnRgS9KnMNGES8xVMwATEkM/Qm7IwTu2ZUXTMBXL3cmf9q4nuh1Vd6xu9TNnCs3diNYFBwL2Xd1K+dXIcogp5q0gjPjjxePHCs1clHAdhxfB6OO1DQqvlQCtWtNiyhywVNgBiFQ1jd6xvb1x9FJ49v6LVsRZYt3BxrMqfRE10kVGtvg4g1jPPNsCT7PTpxUz/2L8IGiIlsXpi9Y3bsj0tPAxA6aXLrbSNzLaR5uEL15JiAUCI01T5Ms9SB8wTOZcYmf/ve7RaNDTJshJrpUrS/IspO1qrkAah4Fw7wN4xIgcVlwb7htKKOpez0zCh28X8P2QD+PXSF3axKB3n8qPTuPBvgbi/c9Y2GPeyr68seRr0hAPJPxBuG5U3878lW/Fznv/jVdp7N9iN9lcDmUGHbRM7l6eRoup4VgQLrFmwmQgKSc2XWU6zaHlnGYVzJdTkDkwDTgjT5HRX0fjooItqJ9McR8675W1bF6T8T5XBpFK+wsZANlFLMC1FvgIiLGszygidSLj7Z/TmMO4TkyKHgIUnjcXeO4LC+ruA0xtPllhm4BNLVcdJZyxCrA/vj1xOV9B6jfLLcSOaaTwOEBXCZm9OLuCB1N78yojOmu8HHaURV7Y2zTABOjApsm2CYsHH6V7zbQU6MBUXEeUvPXLnoWaPukTIT4SCuiyXuQDm7GHxCbOR1ig4osJufTmlTKejnr7mIVVaubaANAGBh7CPam9J+wmVwTowJ01JzDAnRgk56qVEWNcgtjsCgMnCjR0S6XpfRYuSAe3v1sifV4IaJhO0MX2C7fx/mxKE0DQKL0rXZ7RPG7G72hdwJf6T15JtBg29jAjNYR8YranfGgnyqDVpaTBw00ldO7WN3rG71jd6xu/ng6PGKH3y3FIgS9Yhgdnn3qsET3qWhkEdEW/Fmr7oBPZHyJ8tE+/xTpRix0Ecxxd+UWRtB8eIlA5Ox9eJwQZ1ypy15g9mN4bI3hrmjCROvhSdmsikQJ0YEyMWaDI3esdZh4vjbZTkeEJTovXnO2NT6tCK8y0RwboEjsldv5Rlz6MaCgbX0T6+SVGpSBepg3NtiHuyVZhmuhdkPFqxagAHtX6Kb7IpUyqexJY0AvR/zg8h3tSjJqraRAnRePOVsidI/sVifOp3axDOuV0/QFwoJ/gLDAYQZgLlAncOp2HUjYk0jrTrilSKlFTvVXqXPRM+6I3u21CFRj8YKY+bUxpoWMdSvAVW/E1WmiXC3P04pEf5TRpK/OibUZRzuu8HHd65X2D+/auO0Y412xCAcNGr4BvmivnOm9UNNNCbDAnM3dErSdMcZphirkNKLKYLjpaRzSo/bl+m7STSuWR06r2F9+l9KQA7CxsIZNEDMnZNAjpjok6cUh5YSfMDjUOE036kFtIYnOK5ywRE+I8OhJR3uuJgnRgWTCvopd9aezoZ/1Q0aK7s/cpbtUvBAGEJq45U2gTYkoHHbyYwsbDAZ8GHHeDjvTuBx+f0EaJimUXlWimbccW3pv157L5Fyf9W3J6Whqbo1Z9ti2HHeDjvBxoRFaTS1Igvt7i19MPp1OPB8mfsmcWzU5k/BSAJ+5IRZNHZ2ZebvHFuwiBvpHaD97yBdQIv00o1Uz7yzFct1Ok2/FzYiOni91mHsIcqN3rG71iHqo3seJqQTHZB7G4BU6BCYOIEpECdGBO5hxOXkMj26FXcBKCPnt3NEIQWvGh08n76GLYyc+NHGJ1BfotuX1TEf6r2JWihUcVp7uGwgaAK69TRI3P7PuiUbK8zeyly3NJsObK1V4oA1muBErF29fOg4OO8HHeoXAse9lZZJxnLB3Dd+Ihy48AbVEVdkvLWrE4vd0xuZ1aRAnRgT0X1eiTaB3Cs1kYlAtFsY2ODpIbEYRAWMRu93H3o2aw5yKsdB5jlpzqHFYauIM933TBFOhSJlcIUV+SY+9POKa4k3gXJJ04pECYhXpI+Qili6Y1uURJFOnHqzEhVfjzn9W7z2B99fiXeYVi9ZbPtFWriViUXqu+68AprtY3esbvVBbm9UTpxMiO2QEQQanoohzGC7nw0OSCtB5Ynne/kjM6B8jo+C4os8z5hC/+/mPTuzt7vBVSUUme+JNhgTmS0zHHjhZ2kiJt+il6f8IaoulF1+JyBMduBeO2sk1RFTZSIE6JEPTw5fgjh7G3h7SfwMpJ/sq7IIOLX5olNrpvVDsroXaishsTy7HHPEWrG71jX/hd9k47QKSnVdov49xo2nQUOADD8KFcLJDMjdsX3goN30KMFobS1Z+0CGJ6kOc4Xdqgmye6Bh0fkps/Sf3VRZJD9Jkerb+VCj/XufyjKcLlJ04gJhhHS1hXAF1O7WN12AlnqLYJaUhFmZHp3TJutNUq/bnu8pN8Q1rxczpugIRYyW6ISUF/2QtcxvFfUXamF2PlV/RaJkC48lygOcGhsJNqJTMznWDgogRsKZtm0NAtRD0BhSw64VqaRYjV03qjUtcHHeDju5K65cs2iy2D+/3HWN3dhSPsFGiHh9XhkLN494aBpIJ219WL1KddtDCm4V2UQUx6sJznthOHd3rF5RSvVF+vsQDXoidGvbqpEoVc6q69Rpx8OudGEoTxyxoDXkWou0GJxHKV1O7WN10I1Iuy4YOOspdKhjehH4/3BoLs04QkfdlJ4AKAXFeT6lcBYq0/c2mi3PIqpPk8Vgb4mbkonj2uW05xWOajcWZ/I0r1MIlpXS0KJyOw7Be3P0qUFmPK+xY1hgTnv2fr+ipFhhWsH49lXhCM22ysSQqxfHijEYswM7/Cen8/Z+FtVIg9IvWNL7Xl27WN3kKp4Do07rJTSJvspqo5WOPp5Z9Y5dyXSyMi/SUAlEvVmGUmWrB9QRuuJkaYiUcijry5SlNOGwtlQRY3f2RjRom1jd45pxJkHP9+CuuY5hPkF8++05OIx49AYLUk8yvsLGwwJzueOmGvy8+U58KwmRu9Y3esbvWN3rG7277tYzxwvDAnRgT5VJsMCdGBOjAnRgTp+jmGBOnvTowLpBY2PenRgTovJQNmCUcubG3axu9Y3esbvWN2DoP2BNe4voCWaQ47t11eVbF6kK0OE2EPeHxCQFPI8nQJPfAMbfL0iaCw4oNAAnRgMIOdfA4ylKInmpn2np04pECdGBOjAnLhLmx6oDob+BfTJSXTexU+cx/WApvLpmbAhgkrkM0F1GlGk8AKoJ7I+UOTGWitEEh4GdJsMCbbQrjTFi0YEApJNqvWN3rG71jd6xu8VwnHONNjzEWN3DYDmfzQtFfRTovXx33gQISeEcf0wvIKBpEvOqp669g47wcdq6LG71jd6xu9Y3esSlLljYYOGGBOaSmO8TGXg4zAA/vjYAAAAAAAAY0gVU9HuxZf2B5J/wPQAudqy/qh6AKwYz2p5U5zdAFolNVvf8Eu3/sZdFPuLZBlAdXsAQQfNLpBv6MG+08OxKvsq8b30vurNki5crF/JRZFAiBWfjtJ5oaNSO7GJK66PBlR2P85cb7eXpyhCTpZm1BPN5G2AAfx4tnBXYrA00wco0fHZGu7F7ZyFTK+azWW3+AI7a5VN1DkHAk/H+TQhOyXMMYr5mWxrvbQABetNKiIv7jsnHn/MRoR7gB6T2OuPfyOrmXvTJg5hH6huTlgsU8unC9itBHGDhJOkuprcV718DUdpC74Uqc7Qv+efaK208Sc9kvcFSM0vWpY3eKA9zXngp38SrLU0PV9Luc9LvnkuwCmIPOqds50XKdRqvxR7eIMHDygDybOvQHiMiLdpfeBW7xvmS+aQR4hP83SSfvVXS1wCrMIhkfMu0FqdeJot/wfcBmWugGlr0GI39DRAFfKDVv/ZG6+C40Cjovu9TAuCvyMwUR8JrJfKhj7hHkdvYu0c49c8Ax0ocr339gXpdZiBtFiWzG/XuNYPmDKdsEJK3FKjJH5ApIRrNG6M7SrJczD75g40APtuBc4owh2tRzYSZAH8UqiEfzt3+L9NK90zZ6h+2x8ngSaxips7WHBlwhaaulm5pm+npoes9BMG8upeKHytcgL9QdItKIAqPVScK3l96F4TSJkrpwZN9U8Yjc1W2+P2QKggDglC3rYiglJ5GqEeKPCR0vImsMHaeLk2aAbjPAQv9FR9QtyRCd/+oTHYKYQU4NBnmCvOAL+c/u8kxA9SooGLcBCbqi0isPnwY4P+RbEmWYBfrFvgSsUFsv+XEr2CcV2DcHH0/4CjiJvLbqmoo3RtrQe/UFOMhLvHb13gAGlVARmq/yZ1ZCLKNhOd6WvYKbVPdjkkqyrV3wdry/ZqWa278QvZaK2tPZKH8X6Ni0pLqXMnaVPBVVDu6Z99JfiMQlAlOyLMESZIUDnWEF4Rv9pXFLLjqN3qy/5tIT5sZiX/mwH9eHLEyuHJiTPyiH4xgunG7jYyStSjWb9bAY7A0OTaoBPrNXLrMVpbZXfVu3R9roXOYZegA+eyYworGJywQEvMHvsA5GRcTC4ScFNQzl8t/HGhHaludGDQfBO92vN1pLQC773xd2K6lxqdGlM1Hc+/8VVjEINNgCFOHpYwTFCnQpzdtSn95Ie7EwdXSXmwEhsBLvPW1rl0O3ZJuYL3RgX+1bcRjYI8U361RnWHlxvhyO5MDHlW1rL/g9qOXAAEn3YBM+JtKLMQCYyjbYifBq5q4aASRgrcf7HHKHbrZmlhYH5GUC1VdXDNsqncbm9hBFERFYaLFJ0G5L0cSADx6bt2sG34Lu1RjHOUvSPiRe3Kwml21x/vrcu0vdt4zgcsDc8CXbJyshZllzB3kjdidZkqVD7UY7098EX2uYOIILcGdzniXL/hjyoBrWHcQfr7UeCxA1Xvx6ZXaeeRgjPZHL7VPsnrxP9Ya+dIYZLh8lpBc2GyVq7w9ZNnRE0hxb2CBQ/AJ1aV5mXmUETT+9t847d1Zqt6IrGTDZP6BazCxr1guT3DkCazj981ut7kvQA7sw1D05CM68bd3gic8UYKGxJDh9UYsD4KXPhCKD45R8BI+rFK1mm11n2O5AxOLte0MRAUolisEMqqNVpB6H3WG0i0K8P9YCcApEJrpZmwKG/+85eNapvFRkmbHIB1LNGGEzlfkzSp0wRov1Z69u51k0QxIN4GYl8WntTFPHRSynrcEnQBU4USZCIKiolpjcANBHz4yC9Y+JiyWqRHnnXr7TRNh6PtKQqPt3QKUddOL3mEvd37CP8WsuubSKiyH5ujHZlKAJ8r/qSzRWq34st82tL0nzWl/yA/bF3F80F6GVKXeHbGbx/V9GePqFAkfFDJmgCIx3puC3wklhxgZifxyHBIGPZ+osB+vo+LP9Ngl31515lq++FftW9cKz6K0q5VWfjqDyAbLXck5ZCPJpHK7Z4ZZjDpFaqc211vBzl0bkVyLSxZYpVNMooHNXmdz/XfmzLpccVPztPHAWY3krEHS+2P0fIjPSK527HucRuR5ea1RzEw7/nD+OLWoPBZIVpeHtiMdRwSNfA4YkL4kKbq36FWsXOgKbf/8RFDEYXp06czMt3PQ/dR4cYEk5v7gOHqA1ZpGUTtRqJgg/SVvDlgXYQjaI7d6MuX/z9DzGSOSg9Jb7Fpo+aKHENxBJ5UhxWTzRVRMFW/7r7b82mLs8JePJgs9j27PCk7014g2MPTQgvTnNXDCtMy9QOv2fwEFtL1tLBMybi1EkI1Ru0ZVURpxQmvrfenjgDS/2zsHEPpFuDOrdYshrItkJlUNS8G/ApMrLjTrwaHMCkKGXD7JXg93NJRFt1Ewh7uCWqPullecEFAeR7a5/HKhpAcv9H0SFtqHUu4mbUhgVvgthG4WHHRqeSUlg5ldVVVDsVRJ9fXg9H4Lv32/qYjEWq6Rc8hnE4VxBoAsbdUqrn9f9DxyOTYZxMI1Tdx3LpuQ6fENXem/82anjWkrCyESjm9wlwuSfdr+fO6LwnL6E/5YujHAEiPFTwDfFUnZJPCZcXK+qBxstHD1PSgKw2KixS9f1eNTiNaVk79SKCzKxrhj3lehX2vwAlqm4Onyk04YOH03x5L9ncS2e3VGEPudRu1j4ckhhhq3aRljr26VRyLy6BpuHmZzlCaJ6mhMABTo9QSTA8wenOtKDRGM9uOVf37YrOm3veYDw9wHl+vX6pNyG/4MyP/96VboJDhpjwLMmLEMjouQqDY55rhQ8580QLmdSbbDdOTIjpJ8AUSUvYSd8MQuJWy3Aa+By87tYxo8LQKTMVwWSiwkOnWOG43tZTT8r/iS5y+pSvwyc3C0qA2AeWygQWP2JIlnt/mpTGRXjgRc5xrVhPrPSKbNVY7miZomVnTM1o4V0N5edbe++REKOtzq1PCkJJu5zAWbJeSq567rxz4rJ9nMA/jFu9dMdeYGPJxVFOFTZxu27L4AgDchV65MLSKAcf5ZJ8hIxLUYaIhLn+p4CBwVBy3eqAwgKiTcBAGaxwKdNk4oSU+VFmhYsSDBP1ZP66NR1f/4y/ZE8oya44qhWudgW+OrUK8mx37p3n1aWBrDV2aHkyvvedMnBN7H/6MlMTlSq3ihfdrKKOlFGHt2Rotb2CmPzfkP3rVWW7+QWApUdYoKuZxxpNKLUWeMjg1I0JrkV69emWQl2RW1fPDBZP2Y6DYuBmuIhDoA3+1OYUZYDknk7nHDeAT1F8r9EDsO5dkyBpCUu8jG9RxcycWSPCtbkTxPJM9QI6g5ftGPPx3zfIHfS8jP9JIrR8vCXK18XvhEOtAXRabbhU7WNECGrejFVqTjwias+zW9vXBTgPgySMITNJo+0qOojK9ASeO6bfYL7z52yMnK46US8TnEHTFXydGTqEk+LfljOoKLxPtFsa9HuxupTaaPdid/fe9NU7Kfbvq5pIf1NPE0ez3LWwWLF6PpOulm9ljcbujHuXj/hVgE6dWor3Kh4DxktbdVOjm6d2kqz+UUDLxObfduU3fBjpIoWwodYEK9Hn2Do7dPwKUXeplf6A4mrsaYfKnQArEjU8sCbJECnO2+TeNNGnHt+Yp2FpVn6uLo++hHo5sI+xcyXS0XAJd+6VwS7ep4/tGvZXu6G9jSof5vv8hal6YQrMDq1aNI20f/jyKRfZthWwWLtbl91J6K4G4a/N5A3+ujuA+2lZCdXspmkBxMCcIpRHD12wNTxRkoQUAybUvxDeAV7yU4VKfxubi5LecvJLN0uisvJoqe0w8Z3j3RvRqUFMDIRjF7v9CNmJMId8Qx0HYIonaz3Nehs1PBtNHuXRkrxxJQFhaRubfhrw3GRnQr+C+AAAAAAAAIc7gM/qUk1j2kU+zhC7FV6/M06y/4XTAWRWL02yYCP7j+uwHuxZNzuHXzeBmvu31+8jmZ4c0Q7XggbwLADLe+AnRyEIu+d4FPiFIxAnRYxM+vWecCDgHa/5pg4Qwz4RYJ369Mxjz3MAJl6kAVXEefoSuHJQhvb2xAZKaZNIZNCX5xcy6mYy5XakWoJcbz4mUYO7YPJ8N/nCbQemC9TIRq7FRVLNNkrR+zKeKwMXiBF7ntDuM4G2HfvcVCIy4K8Jq6BpkFjzicj7IRb5VC4eWtWAZK2JXyDVQrSHuyHNeRlT28+4j0QJFSoFETPKaPgUA9utjF+nGpchIq7xPo9WsmCGvc4EiP/+2RtueGtRY2eN/n6hA0yDfBvHE4LeHUWGtRXulsvR9Nk4AwbmEDZ9KMO7bviWE+VU5lHNhOAKYdzaIutyOIg7gQz+FT5hPXuWtcM0tj0MFWM3H1tzUfDUUWp7u1R8KQBQp6LHhLVZIzzU2idlrVQ6X/FoAWkyI4w/D5lMZweLse1MGu4PQNwhoEAlA5WXVlvYN0dzZvLVE8mrsHYm6hCekWW2FeykoZeM+GsWSLeorzBcEkkxH5oYaIlmMfRZhal+6uEIlHeWiEMfBJY5t0a9uTZ9IGdz8Y7Tq4FnRpYpyrvc9hn5JFEz6Qn/oYe55tyxyoNxu2YeVK34EnPLySYzA1B99Jr1+EUHcvOg6VGjWpV9NFr2BqRXWlmSvZ2WoLeMhnc6G9SBYsFLRbw1z8K2viM2PRvfs5sxJTyjQZJbUM4GyMwb8QLQNr0VSeabz09iH6AITcDyJRyt/573ezkfOk6d/73OJ79052CYZK37ZO5cUvhRiDPMfuEe/O3FewWp3WKrNdCsoNWIe2RkHl+NjIIToRnVkMYsO/SSrTVaAXuKbtggP2VtCyq/lKzpR7RttCJ7TsxR9TkHCZk+nLzOdkbfee78HWaDXvjFs8H1ImACszfrxrA/8lwFoq05K7ooJAl/HFAu1obNd4fHFxiF6AfMkPG7uOkmofjXL9PKDBWSpGqKOb9YG6g6lFcZ4tYS/4jPD2GCg2PiyeXTCD1QTczn88eWsNUIYH2MyI8bP83wYjrDt67v8rtXTYeslGrVn8qmT1WAMUOP4lGBaS9jNS59NyFnuooavJLz7wBAOiZMN/HYplHSOSBaNBr3o5NpVL5i3uIBG30KvxjDJfWy5Ou+HuVwlwpbK8LH5UUgTPgmr/NMi7G9mGOYT2oaxfjRVMV3pgA0CcBkVBpmVQM6KoYkz3rPGS5szeOjVDDQ9N6gGgdfPOj9N743xOeBzY7ZFmyWiwAUaAG+YWdhI61UxnPkh0r+tUQQfdvgQs8Q+qQ3/TJLaHxoXWbzLYgkdheKNmvvbPFsb0NLYclq3QVXM31izl1MdbDTHMaHTEN5YELC3DqSoZuDOKRjfUTzF3IHLqvzUaszDuaMJ2kKQoi1o0LJ3xIG819W/9xzZpZz3lolAaRrmpNtftuLZecM7Ww1nICmaDBmBwsRMsG/4HJUjIC36BQdLQ50r+ZBtFInw+pDwMHVd2olhObTRNpH5ZHxyB0TrVE9Kw0exOXQc9aZayB3wiwOTEBCvoFLbTAAJ7VKQaH/pkHcr/XxqVpqrHZ3T/lzLrOYIsWxCFLMcupfWPomYL8UkUXz9eMjS9YTnG6MnxI8BGuBp1eEC53hnXRcRG+b6mCYeuBtRLFV5PLXnMJlFP6NuAWP8GE0NtQx+D7iGh3fsd7CtibpzaKEiwQzjidepqofc6Yf1r3WuK0P+Db1nwvamYfSR6P+osX1T4W6UYCkxsEXfvyVIQIFDGf9PxRgyk4TtEZTx7S0p3yNuGzbbCXy+93Lb5B9bs79cq1WuvRgawIFXjdNh/jMK7ozwaCi8arZ48Y/gsRkD3MFu54P74DGFXkoscaeI0NcEmvTL6MuXeTaSUH4cxG+MWene4DtXdRgETbvfdjfb794E2s4Mb0gDirI6GPlwPnAePmLeIjmaemkN1q1FVpLm1e403mg1I0HobzQku+4vLOYm1kbE3Sz6+TIuyZahTlKUQjBn/sZf5tvs7FKt6hPM522ExcAMYelxXZEtsbHYrV9mlyBgUg9WYLS1CGeccN8beq9MaFUHQauNLDI5C9wILWrPEOll9gcLrrXZ1e1mcoVE49UbIREIChphsOolefgELlC9A1r7e3Wzh4Y1kwYaGUn15DvessWZpz19P4jc7B6Q8zrDgIzURftemTacv4vuK+tgnZffAZSPul+YgC78IHTq5EOdJjp2hfEHpRy7c7UBQolC99NUOlfmBxxU3YuwYDwlkJyT0M/39BVP4a8iHO5iq5Xu/mcP7IvULyINDU3lboQiH7NYmx1imTEVwf2z3mCsfoAKLXHXl2yYIq0/PQlIgZZJVAHWFDfvq7F3MwSRppOxUsKrrKtSV3a2uDY+B9A9dg1h0WVP0Zu1Vvk2OeQrLETZtLdtMvkINM7tXDpeKIpirtASl7iqCQB/34BGPZ6QNmL7gYuijWRh/8/xpYJ10IIA9Lm9hs01aoyj3LyO/D90XfgrgoHjQch24GtwnQfpjE7K9yP3HcYq9PMBdrbtZNNQhjWQ3l27PtvCVNr9782zJZmFiuA3yoTKVyGZEU7hyGS3Xvo9pjW3Jq29gZgn/4dTp2tGLoOhtqcwr60BBsPAq49/KVobwrKuxzrJKeRE5gNms8muG483StGWznn9jjQA2Xbs1EGDMNUUqlNgxvgOGl8wYTw71eXdHTzrXo/J1pbkXOcKNDtDfJfjRoFJva/M4FoerP/yb6+JCnw/rmEvUnF4t/FiEsE4vOXP4sSe45b9EGDF6fSasmUn+N2mtbXLoDc0EIRFVly/lZeiyod51R/PsOnKuqi2HMwK+7VoDznhg8b4m6au0L+Z36CZaWnuKh0epGsG572BSUAG84Zx4E1Nk8FX0iZzKms8RZHsNMVbaMWF/eNkLvVziCtoW+OU2BzUbhp1JZ3/S5CBovfELU9qDRnHzc6gYjsZ9QyKZnEhjR9AilYS/6srrhtBRv83myoULhYPRUowoya6oj9CvE2pUB2hJLR2Z5vPazMdQ/aFvE+6J80vu33QFeiFNl53Vyzsh1SXdLVrcAGxknRjR5e9qdEszGaATb7aG1Yc7bu1l1r4JrwkVGqinqcYLq8p2RgDfziNL5sKODeslnpJrjc/zEvYUO+sWRlctORTmq1Foo9ILtUuwJLMM8oGLqbgQmqYcbQU6QlXHKRbZk4KkWBQOiMdKm0NLpWSwAE1EnTQmyFA5WR/gcSpINMmi87gLl4/gLcIqfZkQAAkBvJr1PTKdGwGAOSRQ1T/N/PxTuZG2wBVvjrRac47S5MZKAZwviK37KmgfM2Ov5so+PXX2SSpF8kOh4CL5NonuBBjRV8EHM1fDmnP65vDW9GNkTZBYqj/uiGfekgIbOtqW9pkb5IjXVfXmI+uYWJf5y1I9DkrZNXDeFD30ryw/fJcrJiYmjPtaRzsK5OGWCCCJBvlnaUR5fRsY+1UyQA3JG1BweW6+EQlkWWgDKpXfTT8XqzyhxB/D/DTMZaugF+iILrOQjaZCC6rkPzVQX81Wp8DZ0T69lF1bd4puhEBckM7I0z/VW8EQlRqzSBn3FDz+3Xp4LTK0fE3EGC0kjBNdhJwGvmIU4fRe/ObTLClEVvhI/OXW+KARx1m1ArB0ptLtlmiGAb3TXU5Yq6BkxSHA5wfxu6qWHxlDdA2V8k7AOPe66pnsTK3U3kirHvYs6tQqxP91Y/Tv6fhAcL3r2MLZZFTM4DKIU68g2X6+Gu4B0W4qtrpvs+u3ERgnC7OkEEXYeaI4shPRcBq4/ErimcR+Cg+FN6dmuVsQrvJGXDsh1ZossyE2JL24738sBEFagSXs63wFM0hVkT/OZao1fwAuGCuoDX7afnEpOVmyabWtX3dwN2wBTMmVkVrfc5RwI2nHqiMv6X9ftR2Fzc9yuuGf71SU8CrGtLuwOOtB77ksJiHoUTMi6NjVxwwVYlofvDNLJZwtbPUGG4az8o8QTsvjGHWpopzWyac5qcBdgfjcavYXskBax6J5GIGtKpTzXuaQgPF2OWgEff6IEQvy3fgRJ4+zAMGtFKtSST1vZSSs0tUhWxclpbJZMhifwjiii5IGLLEj+bmuYjtPI9CS/sHXIAMbFkIN6JvHD02k/0KegS2DJ0GylAExXU2Dq5l2tukxQoqt+u8WYfeyIRQCqwFwHEl5KuLnwEnPS3Q/553G1A8BQ2BawQqrWZslTW06EWKo3sO4IOJnXtT18dbTdAZymUKrN8MmYw8BRE/VBckfiIyukCW7A3sN8/6odhSkB6QvaLewLEDsYHLDJrRhIKntEkXAHWGq1EoM51lXTgXOxrEFH2Cu7x5LAIkJ9mrTjMK/BadmC3vVPWDz1jYZQdoRgQYR0D0sy1fTAtDHWgrU1YftLZJuuLUjMXKHZ6iOGg+GGuHv1N7o8uA94u16CRy3324BNIMtUtjDgu6EUPgKPMGGA5Vwr5TS9iSOmthqExNI/0uGPryESU/ooOWZ3aSEJR6EK5L1KtMIGsFVZN3k+qaIe28h0IqrLrIhnh68xYMXK1cD65JqgRwb1kDLnY0L9Dg3XCZ+zGDuboxQuam1kkjWNj5Q24oVOVAgOHUk3wiXRhjU5Tpb770BUoz/8nxHVrQxDLKRydCTPVvpv6ufj8X5yQtdl3ZKX57ojnJo6EMmBXgz5Zd7T1qMh7p4LbZvaXd2h6X734qEy5/otqKPREBYIihoHqEY289QmlpocQwPxZxn77LghhjJYuhmebAstmWXo5PBwbb/RGO8z9ol0B87Ki/znRax/HlghMfeuW/GWK7V+fBT4dWf9WGBSOzoS60ttXPa81anoRNXwiYm04EKjbZ1qCDwS1royLxaR+gZb89MT9Oww/TSaSnd1QQp+O2mDl39zSqqrJovf4E03+vyi7bg9iwDUKfH5iqq2qk9weCb/yv5V1zrGTS+bUhs8HZwyrLsX8n5eHSEpD8AoMVkW0CZw51JZ26xNRJBpwGphLsh2bH5sRBszIbPNddXLhJSD3cdOw28mShilN+tMAZmj56XMWcCmlKvUAAG1AjIuRAwMS+AkidbronZP+f/LDyM8yqqtNK+ldu1lD7iEmkmLH0PrQJkwJYAGgjvkcWgHNZK/cCNlF/zWJ3sBJiEV7mD53k/XKtRsP4XrNltz9J394oHYoCcxI2qC/clVbnUTPge9wCmi40ibMMc3dwIgxEvhLGhd9/vk2L8H/VRJREJDbNem9b4R8+crTpn17aVIOwZ+jR+e/CfstxT9011HRl4RwWLNzEBOdPYB+veYWAAk8He45GTXsl6KllcoEZHDtzDxR9E3NJDh41ToeowXdqbsdJw4cPc2vHHIrxFhf5Xgia2yg4n+JK9D3FAn8M57aIzCF1S3BrFVT5lyYq+uvneQi3EUdEpNO1zu98oRxr0WhF0YjVyRRWVI2YX2TlkMGUH8tTLlI9WgvU9bfkve2umUP9zFJ+g+vScYEBXRcxnXx2eSx3Tsca1oO775OUX9kjaHNv5hOWlAaM6qyYxCIsMup4aWXCJikAC2/9MkaMGQkzDPmCDF8x+0ZdsTMh694e2ydcvZJxaIcX6W5SOvMIV149KUOh5z0HeckqnnDaERnt2RdV5UmSjm2zzEjWWzPGbcL4mdZ7YafC0fhDK+3zABG8zL81hOPsLwzqttCWIhqqIzxNvh+eXmt8W8x6GTxTrkp/oMMGRmzggWzr/9eL049pDYO3uE/Bp1/dNbH2MDwqM31WTJ1qXUklxwUNtS1eixVMH0Ov/PzgL/RMgZlLBhSlqUBqxjfvoyjg4F646hy1Ki85PwUQKz9oJ21Kq1DWg3GOj3RaiNg8JmlKm7m+131F40DYioF56xdgbQ4M22Gi1MARsx0I+qomt7uAKHbVaa216biXI03uAIMlOPw1pYT+DWktIz8w3dGPZHEW6cOLEf39zgDY/qO88KMKftKgetEx/UBhAQbdYUACm2D8dN8AEAx0rC/ksQAoIzlrLwFLZW8g76bntrrA95Rf33y0XzBJ3Z4EAgYXGhIIekWZNEgvsUyJEJTrK8SyZDnrLjDystFbWjYvbfRMluMV9k5En7gtOm/SlCr2f1KAG+sTQuT/oc9VkPB6RR1iekwmnFDExYhqihyEH4Cl0/BEqwkKykYr5X5LVKLSBvSVEWmqEoPM8Dl9l2ovqBEGtOkfme6O+sygrreCfRnpsoSBcsovw/TqkmrsdOtfaz0WGC/Sm0ZNgnBTb+l0jDFohCREWLiGffqO9zQ+rM2oeycQclaRCz7E2Yg3d5zfkH2ZE6ApgKG5MW+p81EjsxxjmK7o6cCor8A2miX9oIRthgAAAAAAAA==";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var uo="180",ai={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hl=0,ja=1,ul=2;var er=1,dl=2,Rn=3,kn=0,Xe=1,Se=2,Wn=0,xi=1,nr=2,Qa=3,$a=4,fl=5,ii=100,pl=101,ml=102,gl=103,_l=104,xl=200,yl=201,vl=202,Ml=203,Hr=204,Gr=205,Sl=206,bl=207,Tl=208,wl=209,El=210,Al=211,Cl=212,Rl=213,Pl=214,fo=0,po=1,mo=2,yi=3,go=4,_o=5,xo=6,yo=7,vo=0,Il=1,Dl=2,Xn=0,Ll=1,Ul=2,Nl=3,Fl=4,Ol=5,Bl=6,zl=7;var tc=300,bi=301,Ti=302,Mo=303,So=304,ir=306,Qi=1e3,ni=1001,Wr=1002,Ze=1003,kl=1004;var sr=1005;var nn=1006,bo=1007;var Pn=1008;var Sn=1009,ec=1010,nc=1011,ls=1012,To=1013,li=1014,bn=1015,hs=1016,wo=1017,Eo=1018,us=1020,ic=35902,sc=35899,rc=1021,oc=1022,Je=1023,$i=1026,ds=1027,Ao=1028,Co=1029,ac=1030,Ro=1031;var Po=1033,rr=33776,or=33777,ar=33778,cr=33779,Io=35840,Do=35841,Lo=35842,Uo=35843,No=36196,Fo=37492,Oo=37496,Bo=37808,zo=37809,ko=37810,Vo=37811,Ho=37812,Go=37813,Wo=37814,Xo=37815,Yo=37816,qo=37817,Zo=37818,Jo=37819,Ko=37820,jo=37821,Qo=36492,$o=36494,ta=36495,ea=36283,na=36284,ia=36285,sa=36286;var Ps=2300,Xr=2301,Vr=2302,Va=2400,Ha=2401,Ga=2402;var Vl=3200,Hl=3201;var ra=0,Gl=1,Yn="",Ge="srgb",vi="srgb-linear",Is="linear",se="srgb";var _i=7680;var Wa=519,Wl=512,Xl=513,Yl=514,cc=515,ql=516,Zl=517,Jl=518,Kl=519,Xa=35044;var lc="300 es",vn=2e3,Ds=2001;var An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bc=1234567,Cs=Math.PI/180,ts=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function hc(i,t){return(i%t+t)%t}function eu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nu(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function iu(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function su(i,t=1){return t-Math.abs(hc(i,t*2)-t)}function ru(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ou(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function au(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cu(i,t){return i+Math.random()*(t-i)}function lu(i){return i*(.5-Math.random())}function hu(i){i!==void 0&&(Bc=i);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uu(i){return i*Cs}function du(i){return i*ts}function fu(i){return(i&i-1)===0&&i!==0}function pu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wi={DEG2RAD:Cs,RAD2DEG:ts,generateUUID:fs,clamp:Jt,euclideanModulo:hc,mapLinear:eu,inverseLerp:nu,lerp:Rs,damp:iu,pingpong:su,smoothstep:ru,smootherstep:ou,randInt:au,randFloat:cu,randFloatSpread:lu,seededRandom:hu,degToRad:uu,radToDeg:du,isPowerOfTwo:fu,ceilPowerOfTwo:pu,floorPowerOfTwo:mu,setQuaternionFromProperEuler:gu,normalize:He,denormalize:Ki},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*v,D=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){let L=Math.sqrt(C),I=Math.atan2(L,p*D);m=Math.sin(m*I)/L,a=Math.sin(a*I)/L}let S=a*D;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+v*S,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new Q,zc=new De,Zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],D=s[1],C=s[4],S=s[7],L=s[2],I=s[5],N=s[8];return r[0]=o*v+a*D+l*L,r[3]=o*m+a*C+l*I,r[6]=o*p+a*S+l*N,r[1]=c*v+h*D+u*L,r[4]=c*m+h*C+u*I,r[7]=c*p+h*S+u*N,r[2]=d*v+f*D+g*L,r[5]=d*m+f*C+g*I,r[8]=d*p+f*S+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Zt;function uc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jl(){let i=Ls("canvas");return i.style.display="block",i}var kc={};function es(i){i in kc||(kc[i]=!0,console.warn(i))}function Ql(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){let i={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vi]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:Vc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Vc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var te=_u();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Yr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Ls("canvas")),Oi.width=t.width,Oi.height=t.height;let s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,ns=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yu=0,ya=new Q,We=class i extends An{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=nn,o=Pn,a=Je,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=fs(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=tc;We.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,S=(f+1)/2,L=(p+1)/2,I=(h+d)/4,N=(u+v)/4,K=(g+m)/4;return C>S&&C>L?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=I/n,r=N/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=K/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=K/r),this.set(n,s,r,e),this}let D=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(D)<.001&&(D=1),this.x=(m-g)/D,this.y=(u-v)/D,this.z=(d-h)/D,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends An{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new We(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Us=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zr=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),vr.subVectors(this.max,Ss),Bi.subVectors(t.a,Ss),zi.subVectors(t.b,Ss),ki.subVectors(t.c,Ss),Jn.subVectors(zi,Bi),Kn.subVectors(ki,zi),fi.subVectors(Bi,ki);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-fi.z,fi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,fi.z,0,-fi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-fi.y,fi.x,0];return!va(e,Bi,zi,ki,vr)||(e=[1,0,0,0,1,0,0,0,1],!va(e,Bi,zi,ki,vr))?!1:(Mr.crossVectors(Jn,Kn),e=[Mr.x,Mr.y,Mr.z],va(e,Bi,zi,ki,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],_n=new Q,yr=new fn,Bi=new Q,zi=new Q,ki=new Q,Jn=new Q,Kn=new Q,fi=new Q,Ss=new Q,vr=new Q,Mr=new Q,pi=new Q;function va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pi.fromArray(i,r);let a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vu=new fn,bs=new Q,Ma=new Q,Vn=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Ma)),this.expandByPoint(bs.copy(t.center).sub(Ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nn=new Q,Sa=new Q,Sr=new Q,jn=new Q,ba=new Q,br=new Q,Ta=new Q,si=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=jn.dot(this.direction),l=-jn.dot(Sr),c=jn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(Sr,d),f}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),br.subVectors(n,t),Ta.crossVectors(ba,br);let o=this.direction.dot(Ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let l=a*this.direction.dot(br.crossVectors(jn,br));if(l<0)return null;let c=a*this.direction.dot(ba.cross(jn));if(c<0||l+c>o)return null;let h=-a*jn.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mu,t,Su)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Qn.crossVectors(n,tn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Qn.crossVectors(n,tn)),Qn.normalize(),Tr.crossVectors(tn,Qn),s[0]=Qn.x,s[4]=Tr.x,s[8]=tn.x,s[1]=Qn.y,s[5]=Tr.y,s[9]=tn.y,s[2]=Qn.z,s[6]=Tr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],D=n[3],C=n[7],S=n[11],L=n[15],I=s[0],N=s[4],K=s[8],x=s[12],M=s[1],F=s[5],Z=s[9],O=s[13],et=s[2],ht=s[6],ct=s[10],gt=s[14],X=s[3],$=s[7],ot=s[11],pt=s[15];return r[0]=o*I+a*M+l*et+c*X,r[4]=o*N+a*F+l*ht+c*$,r[8]=o*K+a*Z+l*ct+c*ot,r[12]=o*x+a*O+l*gt+c*pt,r[1]=h*I+u*M+d*et+f*X,r[5]=h*N+u*F+d*ht+f*$,r[9]=h*K+u*Z+d*ct+f*ot,r[13]=h*x+u*O+d*gt+f*pt,r[2]=g*I+v*M+m*et+p*X,r[6]=g*N+v*F+m*ht+p*$,r[10]=g*K+v*Z+m*ct+p*ot,r[14]=g*x+v*O+m*gt+p*pt,r[3]=D*I+C*M+S*et+L*X,r[7]=D*N+C*F+S*ht+L*$,r[11]=D*K+C*Z+S*ct+L*ot,r[15]=D*x+C*O+S*gt+L*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],D=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,C=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,S=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,L=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,I=e*D+n*C+s*S+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=D*N,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*N,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*N,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*N,t[4]=C*N,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*N,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*N,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*N,t[8]=S*N,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*N,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*N,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*N,t[12]=L*N,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*N,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*N,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,D=l*c,C=l*h,S=l*u,L=n.x,I=n.y,N=n.z;return s[0]=(1-(v+p))*L,s[1]=(f+S)*L,s[2]=(g-C)*L,s[3]=0,s[4]=(f-S)*I,s[5]=(1-(d+p))*I,s[6]=(m+D)*I,s[7]=0,s[8]=(g+C)*N,s[9]=(m-D)*N,s[10]=(1-(d+v))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),a=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ds)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ds)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new Q,xn=new ne,Mu=new Q(0,0,0),Su=new Q(1,1,1),Qn=new Q,Tr=new Q,tn=new Q,Gc=new ne,Wc=new De,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bu=0,Xc=new Q,Hi=new De,Fn=new ne,wr=new Q,Ts=new Q,Tu=new Q,wu=new De,Yc=new Q(1,0,0),qc=new Q(0,1,0),Zc=new Q(0,0,1),Jc={type:"added"},Eu={type:"removed"},Gi={type:"childadded",child:null},wa={type:"childremoved",child:null},Le=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new pn,n=new De,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(Yc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ts,wr,this.up):Fn.lookAt(wr,Ts,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new Q(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new Q,On=new Q,Ea=new Q,Bn=new Q,Wi=new Q,Xi=new Q,Kc=new Q,Aa=new Q,Ca=new Q,Ra=new Q,Pa=new he,Ia=new he,Da=new he,ei=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),On.subVectors(n,e),Ea.subVectors(t,e);let o=yn.dot(yn),a=yn.dot(On),l=yn.dot(Ea),c=On.dot(On),h=On.dot(Ea),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),Ia.setScalar(0),Da.setScalar(0),Pa.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(Ia,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),On.subVectors(t,e),yn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),yn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),Aa.subVectors(t,n);let l=Wi.dot(Aa),c=Xi.dot(Aa);if(l<=0&&c<=0)return e.copy(n);Ca.subVectors(t,s);let h=Wi.dot(Ca),u=Xi.dot(Ca);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Wi,o);Ra.subVectors(t,r);let f=Wi.dot(Ra),g=Xi.dot(Ra);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Xi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Kc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Kc,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Er={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=hc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=La(o,r,t+1/3),this.g=La(o,r,t),this.b=La(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=$l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return te.workingToColorSpace(Fe.copy(this),t),Math.round(Jt(Fe.r*255,0,255))*65536+Math.round(Jt(Fe.g*255,0,255))*256+Math.round(Jt(Fe.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ge){te.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Er);let n=Rs($n.h,Er.h,e),s=Rs($n.s,Er.s,e),r=Rs($n.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new zt;zt.NAMES=$l;var Au=0,Mn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=xi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Gr,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new Q,Ar=new Xt,Cu=0,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xa&&(t.usage=this.usage),t}};var Ns=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ru=0,un=new ne,Ua=new Le,Yi=new Q,en=new fn,ws=new fn,Ce=new Q,Me=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uc(t)?Fs:Ns)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(en.min,ws.min),en.expandByPoint(Ce),Ce.addVectors(en.max,ws.max),en.expandByPoint(Ce)):(en.expandByPoint(ws.min),en.expandByPoint(ws.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(t,c),Ce.add(Yi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let K=0;K<n.count;K++)a[K]=new Q,l[K]=new Q;let c=new Q,h=new Q,u=new Q,d=new Xt,f=new Xt,g=new Xt,v=new Q,m=new Q;function p(K,x,M){c.fromBufferAttribute(n,K),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,K),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(F),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),a[K].add(v),a[x].add(v),a[M].add(v),l[K].add(m),l[x].add(m),l[M].add(m))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let K=0,x=D.length;K<x;++K){let M=D[K],F=M.start,Z=M.count;for(let O=F,et=F+Z;O<et;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let C=new Q,S=new Q,L=new Q,I=new Q;function N(K){L.fromBufferAttribute(s,K),I.copy(L);let x=a[K];C.copy(x),C.sub(L.multiplyScalar(L.dot(x))).normalize(),S.crossVectors(I,x);let F=S.dot(l[K])<0?-1:1;o.setXYZW(K,C.x,C.y,C.z,F)}for(let K=0,x=D.length;K<x;++K){let M=D[K],F=M.start,Z=M.count;for(let O=F,et=F+Z;O<et;O+=3)N(t.getX(O+0)),N(t.getX(O+1)),N(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,h=new Q,u=new Q;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new ne,mi=new si,Cr=new Vn,Qc=new Q,Rr=new Q,Pr=new Q,Ir=new Q,Na=new Q,Dr=new Q,$c=new Q,Lr=new Q,oe=class extends Le{constructor(t=new Me,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Na.fromBufferAttribute(u,t),o?Dr.addScaledVector(Na,h):Dr.addScaledVector(Na.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(Cr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Cr,Qc)===null||mi.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(jc.copy(r).invert(),mi.copy(t.ray).applyMatrix4(jc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],D=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=D,L=C;S<L;S+=3){let I=a.getX(S),N=a.getX(S+1),K=a.getX(S+2);s=Ur(this,p,t,n,c,h,u,I,N,K),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let D=a.getX(m),C=a.getX(m+1),S=a.getX(m+2);s=Ur(this,o,t,n,c,h,u,D,C,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],D=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=D,L=C;S<L;S+=3){let I=S,N=S+1,K=S+2;s=Ur(this,p,t,n,c,h,u,I,N,K),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let D=m,C=m+1,S=m+2;s=Ur(this,o,t,n,c,h,u,D,C,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pu(i,t,e,n,s,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===kn,a),l===null)return null;Lr.copy(a),Lr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:i}}function Ur(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Rr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Ir);let h=Pu(i,t,e,n,Rr,Pr,Ir,$c);if(h){let u=new Q;ei.getBarycoord($c,Rr,Pr,Ir,u),s&&(h.uv=ei.getInterpolatedAttribute(s,a,l,c,u,new Xt)),r&&(h.uv1=ei.getInterpolatedAttribute(r,a,l,c,u,new Xt)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,l,c,u,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Q,materialIndex:0};ei.getNormal(Rr,Pr,Ir,d.normal),h.face=d,h.barycoord=u}return h}var ss=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(v,m,p,D,C,S,L,I,N,K,x){let M=S/N,F=L/K,Z=S/2,O=L/2,et=I/2,ht=N+1,ct=K+1,gt=0,X=0,$=new Q;for(let ot=0;ot<ct;ot++){let pt=ot*F-O;for(let xt=0;xt<ht;xt++){let bt=xt*M-Z;$[v]=bt*D,$[m]=pt*C,$[p]=et,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=I>0?1:-1,h.push($.x,$.y,$.z),u.push(xt/N),u.push(1-ot/K),gt+=1}}for(let ot=0;ot<K;ot++)for(let pt=0;pt<N;pt++){let xt=d+pt+ht*ot,bt=d+pt+ht*(ot+1),yt=d+(pt+1)+ht*(ot+1),Ut=d+(pt+1)+ht*ot;l.push(xt,bt,Ut),l.push(bt,yt,Ut),X+=6}a.addGroup(f,X,x),f+=X,d+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Ei(i[e]);for(let s in n)t[s]=n[s]}return t}function Iu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var th={clone:Ei,merge:Oe},Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Os=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new Q,tl=new Xt,el=new Xt,Re=class extends Os{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,tl,el),e.subVectors(el,tl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Zi=1,Jr=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(qi,Zi,t,e);s.layers=this.layers,this.add(s);let r=new Re(qi,Zi,t,e);r.layers=this.layers,this.add(r);let o=new Re(qi,Zi,t,e);o.layers=this.layers,this.add(o);let a=new Re(qi,Zi,t,e);a.layers=this.layers,this.add(a);let l=new Re(qi,Zi,t,e);l.layers=this.layers,this.add(l);let c=new Re(qi,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bs=class extends We{constructor(t=[],e=bi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kr=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ss(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Wn});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Pn&&(e.minFilter=nn),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ie=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var zs=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var os=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,h=Ze,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new ne,nl=new ne,Nr=[],il=new fn,Nu=new ne,Es=new oe,As=new Vn,Vs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),il.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(il)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),As.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),t.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),nl.multiplyMatrices(n,Ji),Es.matrixWorld=nl,Es.raycast(t,Nr);for(let o=0,a=Nr.length;o<a;o++){let l=Nr[o];l.instanceId=r,l.object=this,e.push(l)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Ao,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fa=new Q,Fu=new Q,Ou=new Zt,qe=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fa.subVectors(n,e).cross(Fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ou.getNormalMatrix(t),s=this.coplanarPoint(Fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Vn,Bu=new Xt(.5,.5),Fr=new Q,as=class{constructor(t=new qe,e=new qe,n=new qe,s=new qe,r=new qe,o=new qe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],D=r[12],C=r[13],S=r[14],L=r[15];if(s[0].setComponents(c-o,f-h,p-g,L-D).normalize(),s[1].setComponents(c+o,f+h,p+g,L+D).normalize(),s[2].setComponents(c+a,f+u,p+v,L+C).normalize(),s[3].setComponents(c-a,f-u,p-v,L-C).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,p-m,L-S).normalize();else if(s[4].setComponents(c-l,f-d,p-m,L-S).normalize(),e===vn)s[5].setComponents(c+l,f+d,p+m,L+S).normalize();else if(e===Ds)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=Bu.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jr=class extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sl=new ne,Ya=new si,Or=new Vn,Br=new Q,Hs=class extends Le{constructor(t=new Me,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;sl.copy(s).invert(),Ya.copy(t.ray).applyMatrix4(sl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);Br.fromBufferAttribute(u,m),rl(Br,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Br.fromBufferAttribute(u,g),rl(Br,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rl(i,t,e,n,s,r,o){let a=Ya.distanceSqToPoint(i);if(a<e){let l=new Q;Ya.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hn=class extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends We{constructor(t,e,n=li,s,r,o,a=Ze,l=Ze,c,h=$i,u=1){if(h!==$i&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ws=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Xt:new Q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],o=[],a=new Q,l=new ne;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new Q)}r[0]=new Q,o[0]=new Q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zr=new Q,Oa=new fc,Ba=new fc,za=new fc,Xs=class extends Qr{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),c=zr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Oa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Ba.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ba.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oa.calc(l),Ba.calc(l),za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Gn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let D=p*d-o;for(let C=0;C<c;C++){let S=C*u-r;g.push(S,-D,0),v.push(0,0,1),m.push(C/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let D=0;D<a;D++){let C=D+c*p,S=D+c*(p+1),L=D+1+c*(p+1),I=D+1+c*p;f.push(C,S,I),f.push(S,L,I)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ys=class extends Mn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Cn=class extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qs=class extends Mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$r=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eo=class extends Si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Va,endingEnd:Va}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ha:r=t,a=2*e-n;break;case Ga:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ha:o=t,l=2*n-e;break;case Ga:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,D=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,C=(-1-f)*m+(1.5+f)*v+.5*g,S=f*m-f*v;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+D*o[c+L]+C*o[l+L]+S*o[u+L];return r}},no=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},io=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Vr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Vr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Xr;var ri=class extends rn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ps;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="number";var oo=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zs=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends rn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ps;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};ao.prototype.ValueTypeName="vector";var co=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},eh=new co,lo=class{constructor(t){this.manager=t!==void 0?t:eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ks=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ka=new ne,ol=new Q,al=new Q,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(ol),al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(al),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var js=class extends Os{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Za=class extends qa{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Za}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ho=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var pc="\\[\\]\\.:\\/",ku=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Vu="[^"+pc.replace("\\.","")+"]",Hu=/((?:WC+[\/:])*)/.source.replace("WC",mc),Gu=/(WCOD+)?/.source.replace("WCOD",Vu),Wu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Xu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Yu=new RegExp("^"+Hu+Gu+Wu+Xu+"$"),qu=["material","materials","bones","map"],Ja=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ku,"")}static parseTrackName(t){let e=Yu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Ja;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var cl=new ne,$s=class{constructor(t,e,n=0,s=1/0){this.ray=new si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cl),this}intersectObject(t,e=!0,n=[]){return Ka(t,this,n,e),n.sort(ll),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ka(t[s],this,n,e);return n.sort(ll),n}};function ll(i,t){return i.distance-t.distance}function Ka(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ka(r[o],t,e,!0)}}var cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var tr=class extends An{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gc(i,t,e,n){let s=Zu(n);switch(e){case rc:return i*t;case Ao:return i*t/s.components*s.byteLength;case Co:return i*t/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case Ro:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case Po:return i*t*4/s.components*s.byteLength;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case Uo:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qo:case $o:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ea:case na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ia:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zu(i){switch(i){case Sn:case ec:return{byteLength:1,components:1};case ls:case nc:case hs:return{byteLength:2,components:1};case wo:case Eo:return{byteLength:2,components:4};case li:case To:case bn:return{byteLength:4,components:1};case ic:case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ju(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ld=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,yd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Md=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Hd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,of=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,If=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Of=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$f=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ip=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_p=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ep=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ap=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:Ku,alphahash_pars_fragment:ju,alphamap_fragment:Qu,alphamap_pars_fragment:$u,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:od,beginnormal_vertex:ad,bsdfs:cd,iridescence_fragment:ld,bumpmap_pars_fragment:hd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:_d,color_vertex:xd,common:yd,cube_uv_reflection_fragment:vd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:bd,emissivemap_fragment:Td,emissivemap_pars_fragment:wd,colorspace_fragment:Ed,colorspace_pars_fragment:Ad,envmap_fragment:Cd,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Pd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Hd,envmap_vertex:Dd,fog_vertex:Ld,fog_pars_vertex:Ud,fog_fragment:Nd,fog_pars_fragment:Fd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:Bd,lights_lambert_fragment:zd,lights_lambert_pars_fragment:kd,lights_pars_begin:Vd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:Yd,lights_physical_fragment:qd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Jd,lights_fragment_maps:Kd,lights_fragment_end:jd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:tf,logdepthbuf_vertex:ef,map_fragment:nf,map_pars_fragment:sf,map_particle_fragment:rf,map_particle_pars_fragment:of,metalnessmap_fragment:af,metalnessmap_pars_fragment:cf,morphinstance_vertex:lf,morphcolor_vertex:hf,morphnormal_vertex:uf,morphtarget_pars_vertex:df,morphtarget_vertex:ff,normal_fragment_begin:pf,normal_fragment_maps:mf,normal_pars_fragment:gf,normal_pars_vertex:_f,normal_vertex:xf,normalmap_pars_fragment:yf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:bf,opaque_fragment:Tf,packing:wf,premultiplied_alpha_fragment:Ef,project_vertex:Af,dithering_fragment:Cf,dithering_pars_fragment:Rf,roughnessmap_fragment:Pf,roughnessmap_pars_fragment:If,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Lf,shadowmap_vertex:Uf,shadowmask_pars_fragment:Nf,skinbase_vertex:Ff,skinning_pars_vertex:Of,skinning_vertex:Bf,skinnormal_vertex:zf,specularmap_fragment:kf,specularmap_pars_fragment:Vf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Gf,transmission_fragment:Wf,transmission_pars_fragment:Xf,uv_pars_fragment:Yf,uv_pars_vertex:qf,uv_vertex:Zf,worldpos_vertex:Jf,background_vert:Kf,background_frag:jf,backgroundCube_vert:Qf,backgroundCube_frag:$f,cube_vert:tp,cube_frag:ep,depth_vert:np,depth_frag:ip,distanceRGBA_vert:sp,distanceRGBA_frag:rp,equirect_vert:op,equirect_frag:ap,linedashed_vert:cp,linedashed_frag:lp,meshbasic_vert:hp,meshbasic_frag:up,meshlambert_vert:dp,meshlambert_frag:fp,meshmatcap_vert:pp,meshmatcap_frag:mp,meshnormal_vert:gp,meshnormal_frag:_p,meshphong_vert:xp,meshphong_frag:yp,meshphysical_vert:vp,meshphysical_frag:Mp,meshtoon_vert:Sp,meshtoon_frag:bp,points_vert:Tp,points_frag:wp,shadow_vert:Ep,shadow_frag:Ap,sprite_vert:Cp,sprite_frag:Rp},Pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},In={basic:{uniforms:Oe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Oe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Oe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Oe([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Oe([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Oe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Oe([Pt.points,Pt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Oe([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Oe([Pt.common,Pt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Oe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Oe([Pt.sprite,Pt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Oe([Pt.common,Pt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Oe([Pt.lights,Pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};In.physical={uniforms:Oe([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var oa={r:0,b:0,g:0},Ai=new pn,Pp=new ne;function Ip(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(C){let S=C.isScene===!0?C.background:null;return S&&S.isTexture&&(S=(C.backgroundBlurriness>0?e:t).get(S)),S}function v(C){let S=!1,L=g(C);L===null?p(a,l):L&&L.isColor&&(p(L,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(C,S){let L=g(S);L&&(L.isCubeTexture||L.mapping===ir)?(h===void 0&&(h=new oe(new ss(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ei(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,N,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ai.copy(S.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(Ai)),h.material.toneMapped=te.getTransfer(L.colorSpace)!==se,(u!==L||d!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new oe(new Gn(2,2),new sn({name:"BackgroundMaterial",uniforms:Ei(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=te.getTransfer(L.colorSpace)!==se,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function p(C,S){C.getRGB(oa,dc(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,S,o)}function D(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,S=1){a.set(C),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,p(a,l)},render:v,addToRenderList:m,dispose:D}}function Dp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,F,Z,O,et){let ht=!1,ct=u(O,Z,F);r!==ct&&(r=ct,c(r.object)),ht=f(M,O,Z,et),ht&&g(M,O,Z,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,S(M,F,Z,O),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,F,Z){let O=Z.wireframe===!0,et=n[M.id];et===void 0&&(et={},n[M.id]=et);let ht=et[F.id];ht===void 0&&(ht={},et[F.id]=ht);let ct=ht[O];return ct===void 0&&(ct=d(l()),ht[O]=ct),ct}function d(M){let F=[],Z=[],O=[];for(let et=0;et<e;et++)F[et]=0,Z[et]=0,O[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,F,Z,O){let et=r.attributes,ht=F.attributes,ct=0,gt=Z.getAttributes();for(let X in gt)if(gt[X].location>=0){let ot=et[X],pt=ht[X];if(pt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;ct++}return r.attributesNum!==ct||r.index!==O}function g(M,F,Z,O){let et={},ht=F.attributes,ct=0,gt=Z.getAttributes();for(let X in gt)if(gt[X].location>=0){let ot=ht[X];ot===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),et[X]=pt,ct++}r.attributes=et,r.attributesNum=ct,r.index=O}function v(){let M=r.newAttributes;for(let F=0,Z=M.length;F<Z;F++)M[F]=0}function m(M){p(M,0)}function p(M,F){let Z=r.newAttributes,O=r.enabledAttributes,et=r.attributeDivisors;Z[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),et[M]!==F&&(i.vertexAttribDivisor(M,F),et[M]=F)}function D(){let M=r.newAttributes,F=r.enabledAttributes;for(let Z=0,O=F.length;Z<O;Z++)F[Z]!==M[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function C(M,F,Z,O,et,ht,ct){ct===!0?i.vertexAttribIPointer(M,F,Z,et,ht):i.vertexAttribPointer(M,F,Z,O,et,ht)}function S(M,F,Z,O){v();let et=O.attributes,ht=Z.getAttributes(),ct=F.defaultAttributeValues;for(let gt in ht){let X=ht[gt];if(X.location>=0){let $=et[gt];if($===void 0&&(gt==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),gt==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let ot=$.normalized,pt=$.itemSize,xt=t.get($);if(xt===void 0)continue;let bt=xt.buffer,yt=xt.type,Ut=xt.bytesPerElement,H=yt===i.INT||yt===i.UNSIGNED_INT||$.gpuType===To;if($.isInterleavedBufferAttribute){let q=$.data,rt=q.stride,_t=$.offset;if(q.isInstancedInterleavedBuffer){for(let V=0;V<X.locationSize;V++)p(X.location+V,q.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let V=0;V<X.locationSize;V++)m(X.location+V);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let V=0;V<X.locationSize;V++)C(X.location+V,pt/X.locationSize,yt,ot,rt*Ut,(_t+pt/X.locationSize*V)*Ut,H)}else{if($.isInstancedBufferAttribute){for(let q=0;q<X.locationSize;q++)p(X.location+q,$.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let q=0;q<X.locationSize;q++)m(X.location+q);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let q=0;q<X.locationSize;q++)C(X.location+q,pt/X.locationSize,yt,ot,pt*Ut,pt/X.locationSize*q*Ut,H)}}else if(ct!==void 0){let ot=ct[gt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(X.location,ot);break;case 3:i.vertexAttrib3fv(X.location,ot);break;case 4:i.vertexAttrib4fv(X.location,ot);break;default:i.vertexAttrib1fv(X.location,ot)}}}}D()}function L(){K();for(let M in n){let F=n[M];for(let Z in F){let O=F[Z];for(let et in O)h(O[et].object),delete O[et];delete F[Z]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let F=n[M.id];for(let Z in F){let O=F[Z];for(let et in O)h(O[et].object),delete O[et];delete F[Z]}delete n[M.id]}function N(M){for(let F in n){let Z=n[F];if(Z[M.id]===void 0)continue;let O=Z[M.id];for(let et in O)h(O[et].object),delete O[et];delete Z[M.id]}}function K(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:K,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:m,disableUnusedAttributes:D}}function Lp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Je&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let K=N===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Sn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==bn&&!K)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:S,vertexTextures:L,maxSamples:I}}function Np(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qe,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let D=r?0:n,C=D*4,S=p.clippingState||null;l.value=S,S=h(g,d,C,f);for(let L=0;L!==C;++L)S[L]=e[L];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=D}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,D=d.matrixWorldInverse;a.getNormalMatrix(D),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,S=f;C!==v;++C,S+=4)o.copy(u[C]).applyMatrix4(D,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Fp(i){let t=new WeakMap;function e(o,a){return a===Mo?o.mapping=bi:a===So&&(o.mapping=Ti),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mo||a===So)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Kr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ms=4,nh=[.125,.215,.35,.446,.526,.582],Pi=20,_c=new js,ih=new zt,xc=null,yc=0,vc=0,Mc=!1,Ri=(1+Math.sqrt(5))/2,ps=1/Ri,sh=[new Q(-Ri,ps,0),new Q(Ri,ps,0),new Q(-ps,0,Ri),new Q(ps,0,Ri),new Q(0,Ri,-ps),new Q(0,Ri,ps),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Op=new Q,la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Op}=r;xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,yc,vc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bi||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:hs,format:Je,colorSpace:vi,depthBuffer:!1},s=rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(r)),this._blurMaterial=zp(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,n,s,r){let l=new Re(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ih),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Mi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new oe(new ss,v),p=!1,D=t.background;D?D.isColor&&(v.color.copy(D),t.background=null,p=!0):(v.color.copy(ih),p=!0);for(let C=0;C<6;C++){let S=C%3;S===0?(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[C],r.y,r.z)):S===1?(l.up.set(0,0,c[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[C],r.z)):(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[C]));let L=this._cubeSize;aa(s,S*L,C>2?L:0,L,L),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=D}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bi||t.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_c)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sh[(s-r-1)%sh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let p=[],D=0;for(let N=0;N<Pi;++N){let K=N/v,x=Math.exp(-K*K/2);p.push(x),N===0?D+=x:N<m&&(D+=2*x)}for(let N=0;N<p.length;N++)p[N]=p[N]/D;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:C}=this;d.dTheta.value=g,d.mipInt.value=C-n;let S=this._sizeLods[s],L=3*S*(s>C-ms?s-C+ms:0),I=4*(this._cubeSize-S);aa(e,L,I,3*S,2*S),l.setRenderTarget(e),l.render(u,_c)}};function Bp(i){let t=[],e=[],n=[],s=i,r=i-ms+1+nh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ms?l=nh[o-i+ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,D=new Float32Array(v*g*f),C=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let I=0;I<f;I++){let N=I%3*2/3-1,K=I>2?0:-1,x=[N,K,0,N+2/3,K,0,N+2/3,K+1,0,N,K,0,N+2/3,K+1,0,N,K+1,0];D.set(x,v*g*I),C.set(d,m*g*I);let M=[I,I,I,I,I,I];S.set(M,p*g*I)}let L=new Me;L.setAttribute("position",new ve(D,v)),L.setAttribute("uv",new ve(C,m)),L.setAttribute("faceIndex",new ve(S,p)),t.push(L),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rh(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zp(i,t,e){let n=new Float32Array(Pi),s=new Q(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function oh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ah(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Mo||l===So,h=l===bi||l===Ti;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new la(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new la(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hp(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let D=f.array;v=f.version;for(let C=0,S=D.length;C<S;C+=3){let L=D[C+0],I=D[C+1],N=D[C+2];d.push(L,I,I,N,N,L)}}else if(g!==void 0){let D=g.array;v=g.version;for(let C=0,S=D.length/3-1;C<S;C+=3){let L=C+0,I=C+1,N=C+2;d.push(L,I,I,N,N,L)}}else return;let m=new(uc(d)?Fs:Ns)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let D=0;D<g;D++)p+=f[D]*v[D];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let x=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],D=a.morphAttributes.color||[],C=0;f===!0&&(C=1),g===!0&&(C=2),v===!0&&(C=3);let S=a.attributes.position.count*C,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let I=new Float32Array(S*L*4*u),N=new Us(I,S,L,u);N.type=bn,N.needsUpdate=!0;let K=C*4;for(let M=0;M<u;M++){let F=m[M],Z=p[M],O=D[M],et=S*L*4*M;for(let ht=0;ht<F.count;ht++){let ct=ht*K;f===!0&&(s.fromBufferAttribute(F,ht),I[et+ct+0]=s.x,I[et+ct+1]=s.y,I[et+ct+2]=s.z,I[et+ct+3]=0),g===!0&&(s.fromBufferAttribute(Z,ht),I[et+ct+4]=s.x,I[et+ct+5]=s.y,I[et+ct+6]=s.z,I[et+ct+7]=0),v===!0&&(s.fromBufferAttribute(O,ht),I[et+ct+8]=s.x,I[et+ct+9]=s.y,I[et+ct+10]=s.z,I[et+ct+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Xt(S,L)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Eh=new We,ch=new Gs(1,1),Ah=new Us,Ch=new Zr,Rh=new Bs,lh=[],hh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function _s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lh[s];if(r===void 0&&(r=new Float32Array(s),lh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ua(i,t){let e=hh[t];e===void 0&&(e=new Int32Array(t),hh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Te(e,n)}}function Qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),Te(e,n)}}function $p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),Te(e,n)}}function tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ch.compareFunction=cc,r=ch):r=Eh,e.setTexture2D(t||r,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ch,s)}function hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ah,s)}function dm(i){switch(i){case 5126:return qp;case 35664:return Zp;case 35665:return Jp;case 35666:return Kp;case 35674:return jp;case 35675:return Qp;case 35676:return $p;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return om;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function fm(i,t){i.uniform1fv(this.addr,t)}function pm(i,t){let e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function mm(i,t){let e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function gm(i,t){let e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function _m(i,t){let e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xm(i,t){let e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ym(i,t){let e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vm(i,t){i.uniform1iv(this.addr,t)}function Mm(i,t){i.uniform2iv(this.addr,t)}function Sm(i,t){i.uniform3iv(this.addr,t)}function bm(i,t){i.uniform4iv(this.addr,t)}function Tm(i,t){i.uniform1uiv(this.addr,t)}function wm(i,t){i.uniform2uiv(this.addr,t)}function Em(i,t){i.uniform3uiv(this.addr,t)}function Am(i,t){i.uniform4uiv(this.addr,t)}function Cm(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eh,r[o])}function Rm(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ch,r[o])}function Pm(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rh,r[o])}function Im(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ah,r[o])}function Dm(i){switch(i){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return xm;case 35676:return ym;case 5124:case 35670:return vm;case 35667:case 35671:return Mm;case 35668:case 35672:return Sm;case 35669:case 35673:return bm;case 5125:return Tm;case 36294:return wm;case 36295:return Em;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Im}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dm(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dm(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function ph(i,t){i.seq.push(t),i.map[t.id]=t}function Lm(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ph(e,c===void 0?new bc(a,i,t):new Tc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wc(a),ph(e,u)),e=u}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function mh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Um=37297,Nm=0;function Fm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var gh=new Zt;function Om(i){te._getMatrix(gh,te.workingColorSpace,i);let t=`mat3( ${gh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Fm(i.getShaderSource(t),a)}else return r}function Bm(i,t){let e=Om(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zm(i,t){let e;switch(t){case Ll:e="Linear";break;case Ul:e="Reinhard";break;case Nl:e="Cineon";break;case Fl:e="ACESFilmic";break;case Bl:e="AgX";break;case zl:e="Neutral";break;case Ol:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ca=new Q;function km(){te.getLuminanceCoefficients(ca);let i=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Hm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lr(i){return i!==""}function xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(Wm,Ym)}var Xm=new Map;function Ym(i,t){let e=Kt[t];if(e===void 0){let n=Xm.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(qm,Zm)}function Zm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===er?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bi:case Ti:t="ENVMAP_TYPE_CUBE";break;case ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ti:t="ENVMAP_MODE_REFRACTION";break}return t}function Qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case Il:t="ENVMAP_BLENDING_MIX";break;case Dl:t="ENVMAP_BLENDING_ADD";break}return t}function $m(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function tg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Jm(e),c=Km(e),h=jm(e),u=Qm(e),d=$m(e),f=Vm(e),g=Hm(r),v=s.createProgram(),m,p,D=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Ec(o),o=xh(o,e),o=yh(o,e),a=Ec(a),a=xh(a,e),a=yh(a,e),o=vh(o),a=vh(a),e.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=D+m+o,S=D+p+a,L=mh(s,s.VERTEX_SHADER,C),I=mh(s,s.FRAGMENT_SHADER,S);s.attachShader(v,L),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(F){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(L)||"",et=s.getShaderInfoLog(I)||"",ht=Z.trim(),ct=O.trim(),gt=et.trim(),X=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,I);else{let ot=_h(s,L,"vertex"),pt=_h(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ht+`
`+ot+`
`+pt)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(ct===""||gt==="")&&($=!1);$&&(F.diagnostics={runnable:X,programLog:ht,vertexShader:{log:ct,prefix:m},fragmentShader:{log:gt,prefix:p}})}s.deleteShader(L),s.deleteShader(I),K=new gs(s,v),x=Gm(s,v)}let K;this.getUniforms=function(){return K===void 0&&N(this),K};let x;this.getAttributes=function(){return x===void 0&&N(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Um)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=I,this}var eg=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=eg++,this.code=t,this.usedTimes=0}};function ng(i,t,e,n,s,r,o){let a=new is,l=new Ac,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,F,Z,O){let et=Z.fog,ht=O.geometry,ct=x.isMeshStandardMaterial?Z.environment:null,gt=(x.isMeshStandardMaterial?e:t).get(x.envMap||ct),X=gt&&gt.mapping===ir?gt.image.height:null,$=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let ot=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,pt=ot!==void 0?ot.length:0,xt=0;ht.morphAttributes.position!==void 0&&(xt=1),ht.morphAttributes.normal!==void 0&&(xt=2),ht.morphAttributes.color!==void 0&&(xt=3);let bt,yt,Ut,H;if($){let Et=In[$];bt=Et.vertexShader,yt=Et.fragmentShader}else bt=x.vertexShader,yt=x.fragmentShader,l.update(x),Ut=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);let q=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),_t=O.isInstancedMesh===!0,V=O.isBatchedMesh===!0,Mt=!!x.map,Ot=!!x.matcap,U=!!gt,Dt=!!x.aoMap,Bt=!!x.lightMap,Lt=!!x.bumpMap,wt=!!x.normalMap,qt=!!x.displacementMap,At=!!x.emissiveMap,Ct=!!x.metalnessMap,Yt=!!x.roughnessMap,kt=x.anisotropy>0,E=x.clearcoat>0,y=x.dispersion>0,tt=x.iridescence>0,A=x.sheen>0,P=x.transmission>0,w=kt&&!!x.anisotropyMap,W=E&&!!x.clearcoatMap,G=E&&!!x.clearcoatNormalMap,j=E&&!!x.clearcoatRoughnessMap,J=tt&&!!x.iridescenceMap,k=tt&&!!x.iridescenceThicknessMap,ut=A&&!!x.sheenColorMap,Tt=A&&!!x.sheenRoughnessMap,mt=!!x.specularMap,ft=!!x.specularColorMap,vt=!!x.specularIntensityMap,B=P&&!!x.transmissionMap,_=P&&!!x.thicknessMap,T=!!x.gradientMap,Y=!!x.alphaMap,R=x.alphaTest>0,z=!!x.alphaHash,st=!!x.extensions,dt=Xn;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Rt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:yt,defines:x.defines,customVertexShaderID:Ut,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:V,batchingColor:V&&O._colorsTexture!==null,instancing:_t,instancingColor:_t&&O.instanceColor!==null,instancingMorph:_t&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:vi,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:Ot,envMap:U,envMapMode:U&&gt.mapping,envMapCubeUVHeight:X,aoMap:Dt,lightMap:Bt,bumpMap:Lt,normalMap:wt,displacementMap:d&&qt,emissiveMap:At,normalMapObjectSpace:wt&&x.normalMapType===Gl,normalMapTangentSpace:wt&&x.normalMapType===ra,metalnessMap:Ct,roughnessMap:Yt,anisotropy:kt,anisotropyMap:w,clearcoat:E,clearcoatMap:W,clearcoatNormalMap:G,clearcoatRoughnessMap:j,dispersion:y,iridescence:tt,iridescenceMap:J,iridescenceThicknessMap:k,sheen:A,sheenColorMap:ut,sheenRoughnessMap:Tt,specularMap:mt,specularColorMap:ft,specularIntensityMap:vt,transmission:P,transmissionMap:B,thicknessMap:_,gradientMap:T,opaque:x.transparent===!1&&x.blending===xi&&x.alphaToCoverage===!1,alphaMap:Y,alphaTest:R,alphaHash:z,combine:x.combine,mapUv:Mt&&v(x.map.channel),aoMapUv:Dt&&v(x.aoMap.channel),lightMapUv:Bt&&v(x.lightMap.channel),bumpMapUv:Lt&&v(x.bumpMap.channel),normalMapUv:wt&&v(x.normalMap.channel),displacementMapUv:qt&&v(x.displacementMap.channel),emissiveMapUv:At&&v(x.emissiveMap.channel),metalnessMapUv:Ct&&v(x.metalnessMap.channel),roughnessMapUv:Yt&&v(x.roughnessMap.channel),anisotropyMapUv:w&&v(x.anisotropyMap.channel),clearcoatMapUv:W&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:G&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:k&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(x.sheenRoughnessMap.channel),specularMapUv:mt&&v(x.specularMap.channel),specularColorMapUv:ft&&v(x.specularColorMap.channel),specularIntensityMapUv:vt&&v(x.specularIntensityMap.channel),transmissionMapUv:B&&v(x.transmissionMap.channel),thicknessMapUv:_&&v(x.thicknessMap.channel),alphaMapUv:Y&&v(x.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(wt||kt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ht.attributes.uv&&(Mt||Y),fog:!!et,useFog:x.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:O.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||V)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)M.push(F),M.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(D(M,x),C(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function D(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function C(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){let M=g[x.type],F;if(M){let Z=In[M];F=th.clone(Z.uniforms)}else F=x.uniforms;return F}function L(x,M){let F;for(let Z=0,O=h.length;Z<O;Z++){let et=h[Z];if(et.cacheKey===M){F=et,++F.usedTimes;break}}return F===void 0&&(F=new tg(i,M,x,r),h.push(F)),F}function I(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function N(x){l.remove(x)}function K(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:I,releaseShaderCache:N,programs:h,dispose:K}}function ig(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||sg),n.length>1&&n.sort(d||Sh),s.length>1&&s.sort(d||Sh)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bh,i.set(n,[o])):s>=r.length?(o=new bh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new zt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cg=0;function lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hg(i){let t=new og,e=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let s=new Q,r=new ne,o=new ne;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,D=0,C=0,S=0,L=0,I=0,N=0;c.sort(lg);for(let x=0,M=c.length;x<M;x++){let F=c[x],Z=F.color,O=F.intensity,et=F.distance,ht=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Z.r*O,u+=Z.g*O,d+=Z.b*O;else if(F.isLightProbe){for(let ct=0;ct<9;ct++)n.probe[ct].addScaledVector(F.sh.coefficients[ct],O);N++}else if(F.isDirectionalLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let gt=F.shadow,X=e.get(F);X.shadowIntensity=gt.intensity,X.shadowBias=gt.bias,X.shadowNormalBias=gt.normalBias,X.shadowRadius=gt.radius,X.shadowMapSize=gt.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=ht,n.directionalShadowMatrix[f]=F.shadow.matrix,D++}n.directional[f]=ct,f++}else if(F.isSpotLight){let ct=t.get(F);ct.position.setFromMatrixPosition(F.matrixWorld),ct.color.copy(Z).multiplyScalar(O),ct.distance=et,ct.coneCos=Math.cos(F.angle),ct.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ct.decay=F.decay,n.spot[v]=ct;let gt=F.shadow;if(F.map&&(n.spotLightMap[L]=F.map,L++,gt.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[v]=gt.matrix,F.castShadow){let X=e.get(F);X.shadowIntensity=gt.intensity,X.shadowBias=gt.bias,X.shadowNormalBias=gt.normalBias,X.shadowRadius=gt.radius,X.shadowMapSize=gt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=ht,S++}v++}else if(F.isRectAreaLight){let ct=t.get(F);ct.color.copy(Z).multiplyScalar(O),ct.halfWidth.set(F.width*.5,0,0),ct.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=ct,m++}else if(F.isPointLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),ct.distance=F.distance,ct.decay=F.decay,F.castShadow){let gt=F.shadow,X=e.get(F);X.shadowIntensity=gt.intensity,X.shadowBias=gt.bias,X.shadowNormalBias=gt.normalBias,X.shadowRadius=gt.radius,X.shadowMapSize=gt.mapSize,X.shadowCameraNear=gt.camera.near,X.shadowCameraFar=gt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=ht,n.pointShadowMatrix[g]=F.shadow.matrix,C++}n.point[g]=ct,g++}else if(F.isHemisphereLight){let ct=t.get(F);ct.skyColor.copy(F.color).multiplyScalar(O),ct.groundColor.copy(F.groundColor).multiplyScalar(O),n.hemi[p]=ct,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let K=n.hash;(K.directionalLength!==f||K.pointLength!==g||K.spotLength!==v||K.rectAreaLength!==m||K.hemiLength!==p||K.numDirectionalShadows!==D||K.numPointShadows!==C||K.numSpotShadows!==S||K.numSpotMaps!==L||K.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=S+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,K.directionalLength=f,K.pointLength=g,K.spotLength=v,K.rectAreaLength=m,K.hemiLength=p,K.numDirectionalShadows=D,K.numPointShadows=C,K.numSpotShadows=S,K.numSpotMaps=L,K.numLightProbes=N,n.version=cg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,D=c.length;p<D;p++){let C=c[p];if(C.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(C.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(C.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(C.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(C.width*.5,0,0),S.halfHeight.set(0,C.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(C.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(m),d++}else if(C.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(C.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Th(i){let t=new hg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ug(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Th(i),t.set(s,[a])):r>=o.length?(a=new Th(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pg(i,t,e){let n=new as,s=new Xt,r=new Xt,o=new he,a=new $r({depthPacking:Hl}),l=new to,c={},h=e.maxTextureSize,u={[kn]:Xe,[Xe]:kn,[Se]:Se},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(I,N,K){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Wn),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let O=p!==Rn&&this.type===Rn,et=p===Rn&&this.type!==Rn;for(let ht=0,ct=I.length;ht<ct;ht++){let gt=I[ht],X=gt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",gt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let $=X.getFrameExtents();if(s.multiply($),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,X.mapSize.y=r.y)),X.map===null||O===!0||et===!0){let pt=this.type!==Rn?{minFilter:Ze,magFilter:Ze}:{};X.map!==null&&X.map.dispose(),X.map=new dn(s.x,s.y,pt),X.map.texture.name=gt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ot=X.getViewportCount();for(let pt=0;pt<ot;pt++){let xt=X.getViewport(pt);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),Z.viewport(o),X.updateMatrices(gt,pt),n=X.getFrustum(),S(N,K,X.camera,gt,this.type)}X.isPointLightShadow!==!0&&this.type===Rn&&D(X,K),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,F)};function D(I,N){let K=t.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new dn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(N,null,K,d,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(N,null,K,f,v,null)}function C(I,N,K,x){let M=null,F=K.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)M=F;else if(M=K.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let Z=M.uuid,O=N.uuid,et=c[Z];et===void 0&&(et={},c[Z]=et);let ht=et[O];ht===void 0&&(ht=M.clone(),et[O]=ht,N.addEventListener("dispose",L)),M=ht}if(M.visible=N.visible,M.wireframe=N.wireframe,x===Rn?M.side=N.shadowSide!==null?N.shadowSide:N.side:M.side=N.shadowSide!==null?N.shadowSide:u[N.side],M.alphaMap=N.alphaMap,M.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,M.map=N.map,M.clipShadows=N.clipShadows,M.clippingPlanes=N.clippingPlanes,M.clipIntersection=N.clipIntersection,M.displacementMap=N.displacementMap,M.displacementScale=N.displacementScale,M.displacementBias=N.displacementBias,M.wireframeLinewidth=N.wireframeLinewidth,M.linewidth=N.linewidth,K.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Z=i.properties.get(M);Z.light=K}return M}function S(I,N,K,x,M){if(I.visible===!1)return;if(I.layers.test(N.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Rn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld);let O=t.update(I),et=I.material;if(Array.isArray(et)){let ht=O.groups;for(let ct=0,gt=ht.length;ct<gt;ct++){let X=ht[ct],$=et[X.materialIndex];if($&&$.visible){let ot=C(I,$,x,M);I.onBeforeShadow(i,I,N,K,O,ot,X),i.renderBufferDirect(K,null,O,ot,I,X),I.onAfterShadow(i,I,N,K,O,ot,X)}}}else if(et.visible){let ht=C(I,et,x,M);I.onBeforeShadow(i,I,N,K,O,ht,null),i.renderBufferDirect(K,null,O,ht,I,null),I.onAfterShadow(i,I,N,K,O,ht,null)}}let Z=I.children;for(let O=0,et=Z.length;O<et;O++)S(Z[O],N,K,x,M)}function L(I){I.target.removeEventListener("dispose",L);for(let K in c){let x=c[K],M=I.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var mg={[fo]:po,[mo]:xo,[go]:yo,[yi]:_o,[po]:fo,[xo]:mo,[yo]:go,[_o]:yi};function gg(i,t){function e(){let B=!1,_=new he,T=null,Y=new he(0,0,0,0);return{setMask:function(R){T!==R&&!B&&(i.colorMask(R,R,R,R),T=R)},setLocked:function(R){B=R},setClear:function(R,z,st,dt,Rt){Rt===!0&&(R*=dt,z*=dt,st*=dt),_.set(R,z,st,dt),Y.equals(_)===!1&&(i.clearColor(R,z,st,dt),Y.copy(_))},reset:function(){B=!1,T=null,Y.set(-1,0,0,0)}}}function n(){let B=!1,_=!1,T=null,Y=null,R=null;return{setReversed:function(z){if(_!==z){let st=t.get("EXT_clip_control");z?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),_=z;let dt=R;R=null,this.setClear(dt)}},getReversed:function(){return _},setTest:function(z){z?q(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(z){T!==z&&!B&&(i.depthMask(z),T=z)},setFunc:function(z){if(_&&(z=mg[z]),Y!==z){switch(z){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case yi:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=z}},setLocked:function(z){B=z},setClear:function(z){R!==z&&(_&&(z=1-z),i.clearDepth(z),R=z)},reset:function(){B=!1,T=null,Y=null,R=null,_=!1}}}function s(){let B=!1,_=null,T=null,Y=null,R=null,z=null,st=null,dt=null,Rt=null;return{setTest:function(Et){B||(Et?q(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Et){_!==Et&&!B&&(i.stencilMask(Et),_=Et)},setFunc:function(Et,ie,$t){(T!==Et||Y!==ie||R!==$t)&&(i.stencilFunc(Et,ie,$t),T=Et,Y=ie,R=$t)},setOp:function(Et,ie,$t){(z!==Et||st!==ie||dt!==$t)&&(i.stencilOp(Et,ie,$t),z=Et,st=ie,dt=$t)},setLocked:function(Et){B=Et},setClear:function(Et){Rt!==Et&&(i.clearStencil(Et),Rt=Et)},reset:function(){B=!1,_=null,T=null,Y=null,R=null,z=null,st=null,dt=null,Rt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,D=null,C=null,S=null,L=null,I=null,N=new zt(0,0,0),K=0,x=!1,M=null,F=null,Z=null,O=null,et=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ct=!1,gt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(X)[1]),ct=gt>=1):X.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ct=gt>=2);let $=null,ot={},pt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),bt=new he().fromArray(pt),yt=new he().fromArray(xt);function Ut(B,_,T,Y){let R=new Uint8Array(4),z=i.createTexture();i.bindTexture(B,z),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<T;st++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,R):i.texImage2D(_+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,R);return z}let H={};H[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(yi),Lt(!1),wt(ja),q(i.CULL_FACE),Dt(Wn);function q(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function rt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function _t(B,_){return u[B]!==_?(i.bindFramebuffer(B,_),u[B]=_,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_),!0):!1}function V(B,_){let T=f,Y=!1;if(B){T=d.get(_),T===void 0&&(T=[],d.set(_,T));let R=B.textures;if(T.length!==R.length||T[0]!==i.COLOR_ATTACHMENT0){for(let z=0,st=R.length;z<st;z++)T[z]=i.COLOR_ATTACHMENT0+z;T.length=R.length,Y=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,Y=!0);Y&&i.drawBuffers(T)}function Mt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Ot={[ii]:i.FUNC_ADD,[pl]:i.FUNC_SUBTRACT,[ml]:i.FUNC_REVERSE_SUBTRACT};Ot[gl]=i.MIN,Ot[_l]=i.MAX;let U={[xl]:i.ZERO,[yl]:i.ONE,[vl]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[El]:i.SRC_ALPHA_SATURATE,[Tl]:i.DST_COLOR,[Sl]:i.DST_ALPHA,[Ml]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[wl]:i.ONE_MINUS_DST_COLOR,[bl]:i.ONE_MINUS_DST_ALPHA,[Al]:i.CONSTANT_COLOR,[Cl]:i.ONE_MINUS_CONSTANT_COLOR,[Rl]:i.CONSTANT_ALPHA,[Pl]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(B,_,T,Y,R,z,st,dt,Rt,Et){if(B===Wn){v===!0&&(rt(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),B!==fl){if(B!==m||Et!==x){if((p!==ii||S!==ii)&&(i.blendEquation(i.FUNC_ADD),p=ii,S=ii),Et)switch(B){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $a:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}D=null,C=null,L=null,I=null,N.set(0,0,0),K=0,m=B,x=Et}return}R=R||_,z=z||T,st=st||Y,(_!==p||R!==S)&&(i.blendEquationSeparate(Ot[_],Ot[R]),p=_,S=R),(T!==D||Y!==C||z!==L||st!==I)&&(i.blendFuncSeparate(U[T],U[Y],U[z],U[st]),D=T,C=Y,L=z,I=st),(dt.equals(N)===!1||Rt!==K)&&(i.blendColor(dt.r,dt.g,dt.b,Rt),N.copy(dt),K=Rt),m=B,x=!1}function Bt(B,_){B.side===Se?rt(i.CULL_FACE):q(i.CULL_FACE);let T=B.side===Xe;_&&(T=!T),Lt(T),B.blending===xi&&B.transparent===!1?Dt(Wn):Dt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Y=B.stencilWrite;a.setTest(Y),Y&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),At(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function wt(B){B!==hl?(q(i.CULL_FACE),B!==F&&(B===ja?i.cullFace(i.BACK):B===ul?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),F=B}function qt(B){B!==Z&&(ct&&i.lineWidth(B),Z=B)}function At(B,_,T){B?(q(i.POLYGON_OFFSET_FILL),(O!==_||et!==T)&&(i.polygonOffset(_,T),O=_,et=T)):rt(i.POLYGON_OFFSET_FILL)}function Ct(B){B?q(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function Yt(B){B===void 0&&(B=i.TEXTURE0+ht-1),$!==B&&(i.activeTexture(B),$=B)}function kt(B,_,T){T===void 0&&($===null?T=i.TEXTURE0+ht-1:T=$);let Y=ot[T];Y===void 0&&(Y={type:void 0,texture:void 0},ot[T]=Y),(Y.type!==B||Y.texture!==_)&&($!==T&&(i.activeTexture(T),$=T),i.bindTexture(B,_||H[B]),Y.type=B,Y.texture=_)}function E(){let B=ot[$];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function A(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function P(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function w(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(B){bt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),bt.copy(B))}function Tt(B){yt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),yt.copy(B))}function mt(B,_){let T=c.get(_);T===void 0&&(T=new WeakMap,c.set(_,T));let Y=T.get(B);Y===void 0&&(Y=i.getUniformBlockIndex(_,B.name),T.set(B,Y))}function ft(B,_){let Y=c.get(_).get(B);l.get(_)!==Y&&(i.uniformBlockBinding(_,Y,B.__bindingPointIndex),l.set(_,Y))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,ot={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,D=null,C=null,S=null,L=null,I=null,N=new zt(0,0,0),K=0,x=!1,M=null,F=null,Z=null,O=null,et=null,bt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:rt,bindFramebuffer:_t,drawBuffers:V,useProgram:Mt,setBlending:Dt,setMaterial:Bt,setFlipSided:Lt,setCullFace:wt,setLineWidth:qt,setPolygonOffset:At,setScissorTest:Ct,activeTexture:Yt,bindTexture:kt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:tt,texImage2D:J,texImage3D:k,updateUBOMapping:mt,uniformBlockBinding:ft,texStorage2D:G,texStorage3D:j,texSubImage2D:A,texSubImage3D:P,compressedTexSubImage2D:w,compressedTexSubImage3D:W,scissor:ut,viewport:Tt,reset:vt}}function _g(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):Ls("canvas")}function v(E,y,tt){let A=1,P=kt(E);if((P.width>tt||P.height>tt)&&(A=tt/Math.max(P.width,P.height)),A<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let w=Math.floor(A*P.width),W=Math.floor(A*P.height);u===void 0&&(u=g(w,W));let G=y?g(w,W):u;return G.width=w,G.height=W,G.getContext("2d").drawImage(E,0,0,w,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+w+"x"+W+")."),G}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function D(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(E,y,tt,A,P=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let w=y;if(y===i.RED&&(tt===i.FLOAT&&(w=i.R32F),tt===i.HALF_FLOAT&&(w=i.R16F),tt===i.UNSIGNED_BYTE&&(w=i.R8)),y===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(w=i.R8UI),tt===i.UNSIGNED_SHORT&&(w=i.R16UI),tt===i.UNSIGNED_INT&&(w=i.R32UI),tt===i.BYTE&&(w=i.R8I),tt===i.SHORT&&(w=i.R16I),tt===i.INT&&(w=i.R32I)),y===i.RG&&(tt===i.FLOAT&&(w=i.RG32F),tt===i.HALF_FLOAT&&(w=i.RG16F),tt===i.UNSIGNED_BYTE&&(w=i.RG8)),y===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(w=i.RG8UI),tt===i.UNSIGNED_SHORT&&(w=i.RG16UI),tt===i.UNSIGNED_INT&&(w=i.RG32UI),tt===i.BYTE&&(w=i.RG8I),tt===i.SHORT&&(w=i.RG16I),tt===i.INT&&(w=i.RG32I)),y===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(w=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(w=i.RGB16UI),tt===i.UNSIGNED_INT&&(w=i.RGB32UI),tt===i.BYTE&&(w=i.RGB8I),tt===i.SHORT&&(w=i.RGB16I),tt===i.INT&&(w=i.RGB32I)),y===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),tt===i.UNSIGNED_INT&&(w=i.RGBA32UI),tt===i.BYTE&&(w=i.RGBA8I),tt===i.SHORT&&(w=i.RGBA16I),tt===i.INT&&(w=i.RGBA32I)),y===i.RGB&&(tt===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),y===i.RGBA){let W=P?Is:te.getTransfer(A);tt===i.FLOAT&&(w=i.RGBA32F),tt===i.HALF_FLOAT&&(w=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(w=W===se?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function S(E,y){let tt;return E?y===null||y===li||y===us?tt=i.DEPTH24_STENCIL8:y===bn?tt=i.DEPTH32F_STENCIL8:y===ls&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===us?tt=i.DEPTH_COMPONENT24:y===bn?tt=i.DEPTH_COMPONENT32F:y===ls&&(tt=i.DEPTH_COMPONENT16),tt}function L(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ze&&E.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=E.target;y.removeEventListener("dispose",I),K(y),y.isVideoTexture&&h.delete(y)}function N(E){let y=E.target;y.removeEventListener("dispose",N),M(y)}function K(E){let y=n.get(E);if(y.__webglInit===void 0)return;let tt=E.source,A=d.get(tt);if(A){let P=A[y.__cacheKey];P.usedTimes--,P.usedTimes===0&&x(E),Object.keys(A).length===0&&d.delete(tt)}n.remove(E)}function x(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let tt=E.source,A=d.get(tt);delete A[y.__cacheKey],o.memory.textures--}function M(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(y.__webglFramebuffer[A]))for(let P=0;P<y.__webglFramebuffer[A].length;P++)i.deleteFramebuffer(y.__webglFramebuffer[A][P]);else i.deleteFramebuffer(y.__webglFramebuffer[A]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[A])}else{if(Array.isArray(y.__webglFramebuffer))for(let A=0;A<y.__webglFramebuffer.length;A++)i.deleteFramebuffer(y.__webglFramebuffer[A]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let A=0;A<y.__webglColorRenderbuffer.length;A++)y.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[A]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=E.textures;for(let A=0,P=tt.length;A<P;A++){let w=n.get(tt[A]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove(tt[A])}n.remove(E)}let F=0;function Z(){F=0}function O(){let E=F;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),F+=1,E}function et(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ht(E,y){let tt=n.get(E);if(E.isVideoTexture&&Ct(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&tt.__version!==E.version){let A=E.image;if(A===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(A.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(tt,E,y);return}}else E.isExternalTexture&&(tt.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+y)}function ct(E,y){let tt=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&tt.__version!==E.version){H(tt,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+y)}function gt(E,y){let tt=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&tt.__version!==E.version){H(tt,E,y);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+y)}function X(E,y){let tt=n.get(E);if(E.version>0&&tt.__version!==E.version){q(tt,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+y)}let $={[Qi]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},ot={[Ze]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},pt={[Wl]:i.NEVER,[Kl]:i.ALWAYS,[Xl]:i.LESS,[cc]:i.LEQUAL,[Yl]:i.EQUAL,[Jl]:i.GEQUAL,[ql]:i.GREATER,[Zl]:i.NOTEQUAL};function xt(E,y){if(y.type===bn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===nn||y.magFilter===bo||y.magFilter===sr||y.magFilter===Pn||y.minFilter===nn||y.minFilter===bo||y.minFilter===sr||y.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,$[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,$[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,$[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ot[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ze||y.minFilter!==sr&&y.minFilter!==Pn||y.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function bt(E,y){let tt=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",I));let A=y.source,P=d.get(A);P===void 0&&(P={},d.set(A,P));let w=et(y);if(w!==E.__cacheKey){P[w]===void 0&&(P[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),P[w].usedTimes++;let W=P[E.__cacheKey];W!==void 0&&(P[E.__cacheKey].usedTimes--,W.usedTimes===0&&x(y)),E.__cacheKey=w,E.__webglTexture=P[w].texture}return tt}function yt(E,y,tt){return Math.floor(Math.floor(E/tt)/y)}function Ut(E,y,tt,A){let w=E.updateRanges;if(w.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,tt,A,y.data);else{w.sort((k,ut)=>k.start-ut.start);let W=0;for(let k=1;k<w.length;k++){let ut=w[W],Tt=w[k],mt=ut.start+ut.count,ft=yt(Tt.start,y.width,4),vt=yt(ut.start,y.width,4);Tt.start<=mt+1&&ft===vt&&yt(Tt.start+Tt.count-1,y.width,4)===ft?ut.count=Math.max(ut.count,Tt.start+Tt.count-ut.start):(++W,w[W]=Tt)}w.length=W+1;let G=i.getParameter(i.UNPACK_ROW_LENGTH),j=i.getParameter(i.UNPACK_SKIP_PIXELS),J=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let k=0,ut=w.length;k<ut;k++){let Tt=w[k],mt=Math.floor(Tt.start/4),ft=Math.ceil(Tt.count/4),vt=mt%y.width,B=Math.floor(mt/y.width),_=ft,T=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,vt,B,_,T,tt,A,y.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,G),i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function H(E,y,tt){let A=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(A=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(A=i.TEXTURE_3D);let P=bt(E,y),w=y.source;e.bindTexture(A,E.__webglTexture,i.TEXTURE0+tt);let W=n.get(w);if(w.version!==W.__version||P===!0){e.activeTexture(i.TEXTURE0+tt);let G=te.getPrimaries(te.workingColorSpace),j=y.colorSpace===Yn?null:te.getPrimaries(y.colorSpace),J=y.colorSpace===Yn||G===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let k=v(y.image,!1,s.maxTextureSize);k=Yt(y,k);let ut=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),mt=C(y.internalFormat,ut,Tt,y.colorSpace,y.isVideoTexture);xt(A,y);let ft,vt=y.mipmaps,B=y.isVideoTexture!==!0,_=W.__version===void 0||P===!0,T=w.dataReady,Y=L(y,k);if(y.isDepthTexture)mt=S(y.format===ds,y.type),_&&(B?e.texStorage2D(i.TEXTURE_2D,1,mt,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,mt,k.width,k.height,0,ut,Tt,null));else if(y.isDataTexture)if(vt.length>0){B&&_&&e.texStorage2D(i.TEXTURE_2D,Y,mt,vt[0].width,vt[0].height);for(let R=0,z=vt.length;R<z;R++)ft=vt[R],B?T&&e.texSubImage2D(i.TEXTURE_2D,R,0,0,ft.width,ft.height,ut,Tt,ft.data):e.texImage2D(i.TEXTURE_2D,R,mt,ft.width,ft.height,0,ut,Tt,ft.data);y.generateMipmaps=!1}else B?(_&&e.texStorage2D(i.TEXTURE_2D,Y,mt,k.width,k.height),T&&Ut(y,k,ut,Tt)):e.texImage2D(i.TEXTURE_2D,0,mt,k.width,k.height,0,ut,Tt,k.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){B&&_&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,mt,vt[0].width,vt[0].height,k.depth);for(let R=0,z=vt.length;R<z;R++)if(ft=vt[R],y.format!==Je)if(ut!==null)if(B){if(T)if(y.layerUpdates.size>0){let st=gc(ft.width,ft.height,y.format,y.type);for(let dt of y.layerUpdates){let Rt=ft.data.subarray(dt*st/ft.data.BYTES_PER_ELEMENT,(dt+1)*st/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,dt,ft.width,ft.height,1,ut,Rt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,0,ft.width,ft.height,k.depth,ut,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,R,mt,ft.width,ft.height,k.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?T&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,0,ft.width,ft.height,k.depth,ut,Tt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,R,mt,ft.width,ft.height,k.depth,0,ut,Tt,ft.data)}else{B&&_&&e.texStorage2D(i.TEXTURE_2D,Y,mt,vt[0].width,vt[0].height);for(let R=0,z=vt.length;R<z;R++)ft=vt[R],y.format!==Je?ut!==null?B?T&&e.compressedTexSubImage2D(i.TEXTURE_2D,R,0,0,ft.width,ft.height,ut,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,R,mt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?T&&e.texSubImage2D(i.TEXTURE_2D,R,0,0,ft.width,ft.height,ut,Tt,ft.data):e.texImage2D(i.TEXTURE_2D,R,mt,ft.width,ft.height,0,ut,Tt,ft.data)}else if(y.isDataArrayTexture)if(B){if(_&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,mt,k.width,k.height,k.depth),T)if(y.layerUpdates.size>0){let R=gc(k.width,k.height,y.format,y.type);for(let z of y.layerUpdates){let st=k.data.subarray(z*R/k.data.BYTES_PER_ELEMENT,(z+1)*R/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,z,k.width,k.height,1,ut,Tt,st)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ut,Tt,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,k.width,k.height,k.depth,0,ut,Tt,k.data);else if(y.isData3DTexture)B?(_&&e.texStorage3D(i.TEXTURE_3D,Y,mt,k.width,k.height,k.depth),T&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ut,Tt,k.data)):e.texImage3D(i.TEXTURE_3D,0,mt,k.width,k.height,k.depth,0,ut,Tt,k.data);else if(y.isFramebufferTexture){if(_)if(B)e.texStorage2D(i.TEXTURE_2D,Y,mt,k.width,k.height);else{let R=k.width,z=k.height;for(let st=0;st<Y;st++)e.texImage2D(i.TEXTURE_2D,st,mt,R,z,0,ut,Tt,null),R>>=1,z>>=1}}else if(vt.length>0){if(B&&_){let R=kt(vt[0]);e.texStorage2D(i.TEXTURE_2D,Y,mt,R.width,R.height)}for(let R=0,z=vt.length;R<z;R++)ft=vt[R],B?T&&e.texSubImage2D(i.TEXTURE_2D,R,0,0,ut,Tt,ft):e.texImage2D(i.TEXTURE_2D,R,mt,ut,Tt,ft);y.generateMipmaps=!1}else if(B){if(_){let R=kt(k);e.texStorage2D(i.TEXTURE_2D,Y,mt,R.width,R.height)}T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Tt,k)}else e.texImage2D(i.TEXTURE_2D,0,mt,ut,Tt,k);m(y)&&p(A),W.__version=w.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function q(E,y,tt){if(y.image.length!==6)return;let A=bt(E,y),P=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+tt);let w=n.get(P);if(P.version!==w.__version||A===!0){e.activeTexture(i.TEXTURE0+tt);let W=te.getPrimaries(te.workingColorSpace),G=y.colorSpace===Yn?null:te.getPrimaries(y.colorSpace),j=y.colorSpace===Yn||W===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let J=y.isCompressedTexture||y.image[0].isCompressedTexture,k=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let z=0;z<6;z++)!J&&!k?ut[z]=v(y.image[z],!0,s.maxCubemapSize):ut[z]=k?y.image[z].image:y.image[z],ut[z]=Yt(y,ut[z]);let Tt=ut[0],mt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),vt=C(y.internalFormat,mt,ft,y.colorSpace),B=y.isVideoTexture!==!0,_=w.__version===void 0||A===!0,T=P.dataReady,Y=L(y,Tt);xt(i.TEXTURE_CUBE_MAP,y);let R;if(J){B&&_&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Y,vt,Tt.width,Tt.height);for(let z=0;z<6;z++){R=ut[z].mipmaps;for(let st=0;st<R.length;st++){let dt=R[st];y.format!==Je?mt!==null?B?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st,vt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st,0,0,dt.width,dt.height,mt,ft,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st,vt,dt.width,dt.height,0,mt,ft,dt.data)}}}else{if(R=y.mipmaps,B&&_){R.length>0&&Y++;let z=kt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Y,vt,z.width,z.height)}for(let z=0;z<6;z++)if(k){B?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ut[z].width,ut[z].height,mt,ft,ut[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,vt,ut[z].width,ut[z].height,0,mt,ft,ut[z].data);for(let st=0;st<R.length;st++){let Rt=R[st].image[z].image;B?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st+1,0,0,Rt.width,Rt.height,mt,ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st+1,vt,Rt.width,Rt.height,0,mt,ft,Rt.data)}}else{B?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,mt,ft,ut[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,vt,mt,ft,ut[z]);for(let st=0;st<R.length;st++){let dt=R[st];B?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st+1,0,0,mt,ft,dt.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,st+1,vt,mt,ft,dt.image[z])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),w.__version=P.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function rt(E,y,tt,A,P,w){let W=r.convert(tt.format,tt.colorSpace),G=r.convert(tt.type),j=C(tt.internalFormat,W,G,tt.colorSpace),J=n.get(y),k=n.get(tt);if(k.__renderTarget=y,!J.__hasExternalTextures){let ut=Math.max(1,y.width>>w),Tt=Math.max(1,y.height>>w);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?e.texImage3D(P,w,j,ut,Tt,y.depth,0,W,G,null):e.texImage2D(P,w,j,ut,Tt,0,W,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),At(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,P,k.__webglTexture,0,qt(y)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,A,P,k.__webglTexture,w),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(E,y,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let A=y.depthTexture,P=A&&A.isDepthTexture?A.type:null,w=S(y.stencilBuffer,P),W=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=qt(y);At(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,w,y.width,y.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,w,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,w,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,E)}else{let A=y.textures;for(let P=0;P<A.length;P++){let w=A[P],W=r.convert(w.format,w.colorSpace),G=r.convert(w.type),j=C(w.internalFormat,W,G,w.colorSpace),J=qt(y);tt&&At(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,j,y.width,y.height):At(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let A=n.get(y.depthTexture);A.__renderTarget=y,(!A.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ht(y.depthTexture,0);let P=A.__webglTexture,w=qt(y);if(y.depthTexture.format===$i)At(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else if(y.depthTexture.format===ds)At(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0);else throw new Error("Unknown depthTexture format")}function Mt(E){let y=n.get(E),tt=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let A=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),A){let P=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,A.removeEventListener("dispose",P)};A.addEventListener("dispose",P),y.__depthDisposeCallback=P}y.__boundDepthTexture=A}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");let A=E.texture.mipmaps;A&&A.length>0?V(y.__webglFramebuffer[0],E):V(y.__webglFramebuffer,E)}else if(tt){y.__webglDepthbuffer=[];for(let A=0;A<6;A++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[A]),y.__webglDepthbuffer[A]===void 0)y.__webglDepthbuffer[A]=i.createRenderbuffer(),_t(y.__webglDepthbuffer[A],E,!1);else{let P=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=y.__webglDepthbuffer[A];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,w)}}else{let A=E.texture.mipmaps;if(A&&A.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),_t(y.__webglDepthbuffer,E,!1);else{let P=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,w)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(E,y,tt){let A=n.get(E);y!==void 0&&rt(A.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&Mt(E)}function U(E){let y=E.texture,tt=n.get(E),A=n.get(y);E.addEventListener("dispose",N);let P=E.textures,w=E.isWebGLCubeRenderTarget===!0,W=P.length>1;if(W||(A.__webglTexture===void 0&&(A.__webglTexture=i.createTexture()),A.__version=y.version,o.memory.textures++),w){tt.__webglFramebuffer=[];for(let G=0;G<6;G++)if(y.mipmaps&&y.mipmaps.length>0){tt.__webglFramebuffer[G]=[];for(let j=0;j<y.mipmaps.length;j++)tt.__webglFramebuffer[G][j]=i.createFramebuffer()}else tt.__webglFramebuffer[G]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){tt.__webglFramebuffer=[];for(let G=0;G<y.mipmaps.length;G++)tt.__webglFramebuffer[G]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(W)for(let G=0,j=P.length;G<j;G++){let J=n.get(P[G]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&At(E)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let G=0;G<P.length;G++){let j=P[G];tt.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[G]);let J=r.convert(j.format,j.colorSpace),k=r.convert(j.type),ut=C(j.internalFormat,J,k,j.colorSpace,E.isXRRenderTarget===!0),Tt=qt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,tt.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(tt.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture),xt(i.TEXTURE_CUBE_MAP,y);for(let G=0;G<6;G++)if(y.mipmaps&&y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)rt(tt.__webglFramebuffer[G][j],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,j);else rt(tt.__webglFramebuffer[G],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let G=0,j=P.length;G<j;G++){let J=P[G],k=n.get(J),ut=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,k.__webglTexture),xt(ut,J),rt(tt.__webglFramebuffer,E,J,i.COLOR_ATTACHMENT0+G,ut,0),m(J)&&p(ut)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(G=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,A.__webglTexture),xt(G,y),y.mipmaps&&y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)rt(tt.__webglFramebuffer[j],E,y,i.COLOR_ATTACHMENT0,G,j);else rt(tt.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,G,0);m(y)&&p(G),e.unbindTexture()}E.depthBuffer&&Mt(E)}function Dt(E){let y=E.textures;for(let tt=0,A=y.length;tt<A;tt++){let P=y[tt];if(m(P)){let w=D(E),W=n.get(P).__webglTexture;e.bindTexture(w,W),p(w),e.unbindTexture()}}}let Bt=[],Lt=[];function wt(E){if(E.samples>0){if(At(E)===!1){let y=E.textures,tt=E.width,A=E.height,P=i.COLOR_BUFFER_BIT,w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(E),G=y.length>1;if(G)for(let J=0;J<y.length;J++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let j=E.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let J=0;J<y.length;J++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let k=n.get(y[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,tt,A,0,0,tt,A,P,i.NEAREST),l===!0&&(Bt.length=0,Lt.length=0,Bt.push(i.COLOR_ATTACHMENT0+J),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Bt.push(w),Lt.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let J=0;J<y.length;J++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let k=n.get(y[J]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function qt(E){return Math.min(s.maxSamples,E.samples)}function At(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Yt(E,y){let tt=E.colorSpace,A=E.format,P=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||tt!==vi&&tt!==Yn&&(te.getTransfer(tt)===se?(A!==Je||P!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),y}function kt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=Z,this.setTexture2D=ht,this.setTexture2DArray=ct,this.setTexture3D=gt,this.setTextureCube=X,this.rebindTextures=Ot,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=At}function xg(i,t){function e(n,s=Yn){let r,o=te.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return i.BYTE;if(n===nc)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===oc)return i.RGB;if(n===Je)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===Ao)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===ac)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===cr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Do||n===Lo||n===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Fo)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===Yo||n===qo||n===Zo||n===Jo||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===$o||n===ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ea||n===na||n===ia||n===sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:yg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends An{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Rc,p={},D=e.getContextAttributes(),C=null,S=null,L=[],I=[],N=new Xt,K=null,x=new Re;x.viewport=new he;let M=new Re;M.viewport=new he;let F=[x,M],Z=new ho,O=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=L[H];return q===void 0&&(q=new rs,L[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=L[H];return q===void 0&&(q=new rs,L[H]=q),q.getGripSpace()},this.getHand=function(H){let q=L[H];return q===void 0&&(q=new rs,L[H]=q),q.getHandSpace()};function ht(H){let q=I.indexOf(H.inputSource);if(q===-1)return;let rt=L[q];rt!==void 0&&(rt.update(H.inputSource,H.frame,c||o),rt.dispatchEvent({type:H.type,data:H.inputSource}))}function ct(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",gt);for(let H=0;H<L.length;H++){let q=I[H];q!==null&&(I[H]=null,L[H].disconnect(q))}O=null,et=null,m.reset();for(let H in p)delete p[H];t.setRenderTarget(C),f=null,d=null,u=null,s=null,S=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(K),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",gt),D.xrCompatible!==!0&&await e.makeXRCompatible(),K=t.getPixelRatio(),t.getSize(N),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,_t=null,V=null;D.depth&&(V=D.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=D.stencil?ds:$i,_t=D.stencil?us:li);let Mt={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new dn(d.textureWidth,d.textureHeight,{format:Je,type:Sn,depthTexture:new Gs(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new dn(f.framebufferWidth,f.framebufferHeight,{format:Je,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function gt(H){for(let q=0;q<H.removed.length;q++){let rt=H.removed[q],_t=I.indexOf(rt);_t>=0&&(I[_t]=null,L[_t].disconnect(rt))}for(let q=0;q<H.added.length;q++){let rt=H.added[q],_t=I.indexOf(rt);if(_t===-1){for(let Mt=0;Mt<L.length;Mt++)if(Mt>=I.length){I.push(rt),_t=Mt;break}else if(I[Mt]===null){I[Mt]=rt,_t=Mt;break}if(_t===-1)break}let V=L[_t];V&&V.connect(rt)}}let X=new Q,$=new Q;function ot(H,q,rt){X.setFromMatrixPosition(q.matrixWorld),$.setFromMatrixPosition(rt.matrixWorld);let _t=X.distanceTo($),V=q.projectionMatrix.elements,Mt=rt.projectionMatrix.elements,Ot=V[14]/(V[10]-1),U=V[14]/(V[10]+1),Dt=(V[9]+1)/V[5],Bt=(V[9]-1)/V[5],Lt=(V[8]-1)/V[0],wt=(Mt[8]+1)/Mt[0],qt=Ot*Lt,At=Ot*wt,Ct=_t/(-Lt+wt),Yt=Ct*-Lt;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Yt),H.translateZ(Ct),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),V[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let kt=Ot+Ct,E=U+Ct,y=qt-Yt,tt=At+(_t-Yt),A=Dt*U/E*kt,P=Bt*U/E*kt;H.projectionMatrix.makePerspective(y,tt,A,P,kt,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function pt(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let q=H.near,rt=H.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),Z.near=M.near=x.near=q,Z.far=M.far=x.far=rt,(O!==Z.near||et!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),O=Z.near,et=Z.far),Z.layers.mask=H.layers.mask|6,x.layers.mask=Z.layers.mask&3,M.layers.mask=Z.layers.mask&5;let _t=H.parent,V=Z.cameras;pt(Z,_t);for(let Mt=0;Mt<V.length;Mt++)pt(V[Mt],_t);V.length===2?ot(Z,x,M):Z.projectionMatrix.copy(x.projectionMatrix),xt(H,Z,_t)};function xt(H,q,rt){rt===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(rt.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ts*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(H){return p[H]};let bt=null;function yt(H,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let _t=!1;rt.length!==Z.cameras.length&&(Z.cameras.length=0,_t=!0);for(let U=0;U<rt.length;U++){let Dt=rt[U],Bt=null;if(f!==null)Bt=f.getViewport(Dt);else{let wt=u.getViewSubImage(d,Dt);Bt=wt.viewport,U===0&&(t.setRenderTargetTextures(S,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(S))}let Lt=F[U];Lt===void 0&&(Lt=new Re,Lt.layers.enable(U),Lt.viewport=new he,F[U]=Lt),Lt.matrix.fromArray(Dt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Dt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),U===0&&(Z.matrix.copy(Lt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),_t===!0&&Z.cameras.push(Lt)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let U=u.getDepthInformation(rt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(V&&V.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<rt.length;U++){let Dt=rt[U].camera;if(Dt){let Bt=p[Dt];Bt||(Bt=new Ws,p[Dt]=Bt);let Lt=u.getCameraImage(Dt);Bt.sourceTexture=Lt}}}}for(let rt=0;rt<L.length;rt++){let _t=I[rt],V=L[rt];_t!==null&&V!==void 0&&V.update(_t,q,c||o)}bt&&bt(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Ut=new wh;Ut.setAnimationLoop(yt),this.setAnimationLoop=function(H){bt=H},this.dispose=function(){}}},Ci=new pn,Mg=new ne;function Sg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,D,C,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,D,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let D=t.get(p),C=D.envMap,S=D.envMapRotation;C&&(m.envMap.value=C,Ci.copy(S),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Ci)),m.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,D,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*D,m.scale.value=C*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,D){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=D.texture,m.transmissionSamplerSize.value.set(D.width,D.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let D=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(D.matrixWorld),m.nearDistance.value=D.shadow.camera.near,m.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(D,C){let S=C.program;n.uniformBlockBinding(D,S)}function c(D,C){let S=s[D.id];S===void 0&&(g(D),S=h(D),s[D.id]=S,D.addEventListener("dispose",m));let L=C.program;n.updateUBOMapping(D,L);let I=t.render.frame;r[D.id]!==I&&(d(D),r[D.id]=I)}function h(D){let C=u();D.__bindingPointIndex=C;let S=i.createBuffer(),L=D.__size,I=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,S),S}function u(){for(let D=0;D<a;D++)if(o.indexOf(D)===-1)return o.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(D){let C=s[D.id],S=D.uniforms,L=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let I=0,N=S.length;I<N;I++){let K=Array.isArray(S[I])?S[I]:[S[I]];for(let x=0,M=K.length;x<M;x++){let F=K[x];if(f(F,I,x,L)===!0){let Z=F.__offset,O=Array.isArray(F.value)?F.value:[F.value],et=0;for(let ht=0;ht<O.length;ht++){let ct=O[ht],gt=v(ct);typeof ct=="number"||typeof ct=="boolean"?(F.__data[0]=ct,i.bufferSubData(i.UNIFORM_BUFFER,Z+et,F.__data)):ct.isMatrix3?(F.__data[0]=ct.elements[0],F.__data[1]=ct.elements[1],F.__data[2]=ct.elements[2],F.__data[3]=0,F.__data[4]=ct.elements[3],F.__data[5]=ct.elements[4],F.__data[6]=ct.elements[5],F.__data[7]=0,F.__data[8]=ct.elements[6],F.__data[9]=ct.elements[7],F.__data[10]=ct.elements[8],F.__data[11]=0):(ct.toArray(F.__data,et),et+=gt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(D,C,S,L){let I=D.value,N=C+"_"+S;if(L[N]===void 0)return typeof I=="number"||typeof I=="boolean"?L[N]=I:L[N]=I.clone(),!0;{let K=L[N];if(typeof I=="number"||typeof I=="boolean"){if(K!==I)return L[N]=I,!0}else if(K.equals(I)===!1)return K.copy(I),!0}return!1}function g(D){let C=D.uniforms,S=0,L=16;for(let N=0,K=C.length;N<K;N++){let x=Array.isArray(C[N])?C[N]:[C[N]];for(let M=0,F=x.length;M<F;M++){let Z=x[M],O=Array.isArray(Z.value)?Z.value:[Z.value];for(let et=0,ht=O.length;et<ht;et++){let ct=O[et],gt=v(ct),X=S%L,$=X%gt.boundary,ot=X+$;S+=$,ot!==0&&L-ot<gt.storage&&(S+=L-ot),Z.__data=new Float32Array(gt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=gt.storage}}}let I=S%L;return I>0&&(S+=L-I),D.__size=S,D.__cache={},this}function v(D){let C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=48,C.storage=48):D.isMatrix4?(C.boundary=64,C.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),C}function m(D){let C=D.target;C.removeEventListener("dispose",m);let S=o.indexOf(C.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let D in s)i.deleteBuffer(s[D]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ha=class{constructor(t={}){let{canvas:e=jl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,D=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1;this._outputColorSpace=Ge;let I=0,N=0,K=null,x=-1,M=null,F=new he,Z=new he,O=null,et=new zt(0),ht=0,ct=e.width,gt=e.height,X=1,$=null,ot=null,pt=new he(0,0,ct,gt),xt=new he(0,0,ct,gt),bt=!1,yt=new as,Ut=!1,H=!1,q=new ne,rt=new Q,_t=new he,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Ot(){return K===null?X:1}let U=n;function Dt(b,nt){return e.getContext(b,nt)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uo}`),e.addEventListener("webglcontextlost",T,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",R,!1),U===null){let nt="webgl2";if(U=Dt(nt,b),U===null)throw Dt(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Bt,Lt,wt,qt,At,Ct,Yt,kt,E,y,tt,A,P,w,W,G,j,J,k,ut,Tt,mt,ft,vt;function B(){Bt=new Vp(U),Bt.init(),mt=new xg(U,Bt),Lt=new Up(U,Bt,t,mt),wt=new gg(U,Bt),Lt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),qt=new Wp(U),At=new ig,Ct=new _g(U,Bt,wt,At,Lt,mt,qt),Yt=new Fp(S),kt=new kp(S),E=new Ju(U),ft=new Dp(U,E),y=new Hp(U,E,qt,ft),tt=new Yp(U,y,E,qt),k=new Xp(U,Lt,Ct),G=new Np(At),A=new ng(S,Yt,kt,Bt,Lt,ft,G),P=new Sg(S,At),w=new rg,W=new ug(Bt),J=new Ip(S,Yt,kt,wt,tt,f,l),j=new pg(S,tt,Lt),vt=new bg(U,qt,Lt,wt),ut=new Lp(U,Bt,qt),Tt=new Gp(U,Bt,qt),qt.programs=A.programs,S.capabilities=Lt,S.extensions=Bt,S.properties=At,S.renderLists=w,S.shadowMap=j,S.state=wt,S.info=qt}B();let _=new Pc(S,U);this.xr=_,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(ct,gt,!1))},this.getSize=function(b){return b.set(ct,gt)},this.setSize=function(b,nt,at=!0){if(_.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=b,gt=nt,e.width=Math.floor(b*X),e.height=Math.floor(nt*X),at===!0&&(e.style.width=b+"px",e.style.height=nt+"px"),this.setViewport(0,0,b,nt)},this.getDrawingBufferSize=function(b){return b.set(ct*X,gt*X).floor()},this.setDrawingBufferSize=function(b,nt,at){ct=b,gt=nt,X=at,e.width=Math.floor(b*at),e.height=Math.floor(nt*at),this.setViewport(0,0,b,nt)},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(pt)},this.setViewport=function(b,nt,at,lt){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,nt,at,lt),wt.viewport(F.copy(pt).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,nt,at,lt){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,nt,at,lt),wt.scissor(Z.copy(xt).multiplyScalar(X).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(b){wt.setScissorTest(bt=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(b=!0,nt=!0,at=!0){let lt=0;if(b){let it=!1;if(K!==null){let St=K.texture.format;it=St===Po||St===Ro||St===Co}if(it){let St=K.texture.type,It=St===Sn||St===li||St===ls||St===us||St===wo||St===Eo,Ft=J.getClearColor(),Nt=J.getClearAlpha(),Gt=Ft.r,Wt=Ft.g,Vt=Ft.b;It?(g[0]=Gt,g[1]=Wt,g[2]=Vt,g[3]=Nt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Gt,v[1]=Wt,v[2]=Vt,v[3]=Nt,U.clearBufferiv(U.COLOR,0,v))}else lt|=U.COLOR_BUFFER_BIT}nt&&(lt|=U.DEPTH_BUFFER_BIT),at&&(lt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",T,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",R,!1),J.dispose(),w.dispose(),W.dispose(),At.dispose(),Yt.dispose(),kt.dispose(),tt.dispose(),ft.dispose(),vt.dispose(),A.dispose(),_.dispose(),_.removeEventListener("sessionstart",$t),_.removeEventListener("sessionend",Pe),xe.stop()};function T(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=qt.autoReset,nt=j.enabled,at=j.autoUpdate,lt=j.needsUpdate,it=j.type;B(),qt.autoReset=b,j.enabled=nt,j.autoUpdate=at,j.needsUpdate=lt,j.type=it}function R(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function z(b){let nt=b.target;nt.removeEventListener("dispose",z),st(nt)}function st(b){dt(b),At.remove(b)}function dt(b){let nt=At.get(b).programs;nt!==void 0&&(nt.forEach(function(at){A.releaseProgram(at)}),b.isShaderMaterial&&A.releaseShaderCache(b))}this.renderBufferDirect=function(b,nt,at,lt,it,St){nt===null&&(nt=V);let It=it.isMesh&&it.matrixWorld.determinant()<0,Ft=qh(b,nt,at,lt,it);wt.setMaterial(lt,It);let Nt=at.index,Gt=1;if(lt.wireframe===!0){if(Nt=y.getWireframeAttribute(at),Nt===void 0)return;Gt=2}let Wt=at.drawRange,Vt=at.attributes.position,Qt=Wt.start*Gt,re=(Wt.start+Wt.count)*Gt;St!==null&&(Qt=Math.max(Qt,St.start*Gt),re=Math.min(re,(St.start+St.count)*Gt)),Nt!==null?(Qt=Math.max(Qt,0),re=Math.min(re,Nt.count)):Vt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Vt.count));let _e=re-Qt;if(_e<0||_e===1/0)return;ft.setup(it,lt,Ft,at,Nt);let ue,ce=ut;if(Nt!==null&&(ue=E.get(Nt),ce=Tt,ce.setIndex(ue)),it.isMesh)lt.wireframe===!0?(wt.setLineWidth(lt.wireframeLinewidth*Ot()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(it.isLine){let Ht=lt.linewidth;Ht===void 0&&(Ht=1),wt.setLineWidth(Ht*Ot()),it.isLineSegments?ce.setMode(U.LINES):it.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else it.isPoints?ce.setMode(U.POINTS):it.isSprite&&ce.setMode(U.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ce.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Ht=it._multiDrawStarts,me=it._multiDrawCounts,ee=it._multiDrawCount,Qe=Nt?E.get(Nt).bytesPerElement:1,Fi=At.get(lt).currentProgram.getUniforms();for(let $e=0;$e<ee;$e++)Fi.setValue(U,"_gl_DrawID",$e),ce.render(Ht[$e]/Qe,me[$e])}else if(it.isInstancedMesh)ce.renderInstances(Qt,_e,it.count);else if(at.isInstancedBufferGeometry){let Ht=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,me=Math.min(at.instanceCount,Ht);ce.renderInstances(Qt,_e,me)}else ce.render(Qt,_e)};function Rt(b,nt,at){b.transparent===!0&&b.side===Se&&b.forceSinglePass===!1?(b.side=Xe,b.needsUpdate=!0,Ln(b,nt,at),b.side=kn,b.needsUpdate=!0,Ln(b,nt,at),b.side=Se):Ln(b,nt,at)}this.compile=function(b,nt,at=null){at===null&&(at=b),p=W.get(at),p.init(nt),C.push(p),at.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),b!==at&&b.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),p.setupLights();let lt=new Set;return b.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let St=it.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let Ft=St[It];Rt(Ft,at,it),lt.add(Ft)}else Rt(St,at,it),lt.add(St)}),p=C.pop(),lt},this.compileAsync=function(b,nt,at=null){let lt=this.compile(b,nt,at);return new Promise(it=>{function St(){if(lt.forEach(function(It){At.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){it(b);return}setTimeout(St,10)}Bt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Et=null;function ie(b){Et&&Et(b)}function $t(){xe.stop()}function Pe(){xe.start()}let xe=new wh;xe.setAnimationLoop(ie),typeof self<"u"&&xe.setContext(self),this.setAnimationLoop=function(b){Et=b,_.setAnimationLoop(b),b===null?xe.stop():xe.start()},_.addEventListener("sessionstart",$t),_.addEventListener("sessionend",Pe),this.render=function(b,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),_.enabled===!0&&_.isPresenting===!0&&(_.cameraAutoUpdate===!0&&_.updateCamera(nt),nt=_.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,nt,K),p=W.get(b,C.length),p.init(nt),C.push(p),q.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),yt.setFromProjectionMatrix(q,vn,nt.reversedDepth),H=this.localClippingEnabled,Ut=G.init(this.clippingPlanes,H),m=w.get(b,D.length),m.init(),D.push(m),_.enabled===!0&&_.isPresenting===!0){let St=S.xr.getDepthSensingMesh();St!==null&&je(St,nt,-1/0,S.sortObjects)}je(b,nt,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort($,ot),Mt=_.enabled===!1||_.isPresenting===!1||_.hasDepthSensing()===!1,Mt&&J.addToRenderList(m,b),this.info.render.frame++,Ut===!0&&G.beginShadows();let at=p.state.shadowsArray;j.render(at,b,nt),Ut===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=m.opaque,it=m.transmissive;if(p.setupLights(),nt.isArrayCamera){let St=nt.cameras;if(it.length>0)for(let It=0,Ft=St.length;It<Ft;It++){let Nt=St[It];Ni(lt,it,b,Nt)}Mt&&J.render(b);for(let It=0,Ft=St.length;It<Ft;It++){let Nt=St[It];ke(m,b,Nt,Nt.viewport)}}else it.length>0&&Ni(lt,it,b,nt),Mt&&J.render(b),ke(m,b,nt);K!==null&&N===0&&(Ct.updateMultisampleRenderTarget(K),Ct.updateRenderTargetMipmap(K)),b.isScene===!0&&b.onAfterRender(S,b,nt),ft.resetDefaultState(),x=-1,M=null,C.pop(),C.length>0?(p=C[C.length-1],Ut===!0&&G.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,D.pop(),D.length>0?m=D[D.length-1]:m=null};function je(b,nt,at,lt){if(b.visible===!1)return;if(b.layers.test(nt.layers)){if(b.isGroup)at=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(nt);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||yt.intersectsSprite(b)){lt&&_t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(q);let It=tt.update(b),Ft=b.material;Ft.visible&&m.push(b,It,Ft,at,_t.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||yt.intersectsObject(b))){let It=tt.update(b),Ft=b.material;if(lt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),_t.copy(b.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),_t.copy(It.boundingSphere.center)),_t.applyMatrix4(b.matrixWorld).applyMatrix4(q)),Array.isArray(Ft)){let Nt=It.groups;for(let Gt=0,Wt=Nt.length;Gt<Wt;Gt++){let Vt=Nt[Gt],Qt=Ft[Vt.materialIndex];Qt&&Qt.visible&&m.push(b,It,Qt,at,_t.z,Vt)}}else Ft.visible&&m.push(b,It,Ft,at,_t.z,null)}}let St=b.children;for(let It=0,Ft=St.length;It<Ft;It++)je(St[It],nt,at,lt)}function ke(b,nt,at,lt){let it=b.opaque,St=b.transmissive,It=b.transparent;p.setupLightsView(at),Ut===!0&&G.setGlobalState(S.clippingPlanes,at),lt&&wt.viewport(F.copy(lt)),it.length>0&&Zn(it,nt,at),St.length>0&&Zn(St,nt,at),It.length>0&&Zn(It,nt,at),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ni(b,nt,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new dn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?hs:Sn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let St=p.state.transmissionRenderTarget[lt.id],It=lt.viewport||F;St.setSize(It.z*S.transmissionResolutionScale,It.w*S.transmissionResolutionScale);let Ft=S.getRenderTarget(),Nt=S.getActiveCubeFace(),Gt=S.getActiveMipmapLevel();S.setRenderTarget(St),S.getClearColor(et),ht=S.getClearAlpha(),ht<1&&S.setClearColor(16777215,.5),S.clear(),Mt&&J.render(at);let Wt=S.toneMapping;S.toneMapping=Xn;let Vt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),Ut===!0&&G.setGlobalState(S.clippingPlanes,lt),Zn(b,at,lt),Ct.updateMultisampleRenderTarget(St),Ct.updateRenderTargetMipmap(St),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let re=0,_e=nt.length;re<_e;re++){let ue=nt[re],ce=ue.object,Ht=ue.geometry,me=ue.material,ee=ue.group;if(me.side===Se&&ce.layers.test(lt.layers)){let Qe=me.side;me.side=Xe,me.needsUpdate=!0,ui(ce,at,lt,Ht,me,ee),me.side=Qe,me.needsUpdate=!0,Qt=!0}}Qt===!0&&(Ct.updateMultisampleRenderTarget(St),Ct.updateRenderTargetMipmap(St))}S.setRenderTarget(Ft,Nt,Gt),S.setClearColor(et,ht),Vt!==void 0&&(lt.viewport=Vt),S.toneMapping=Wt}function Zn(b,nt,at){let lt=nt.isScene===!0?nt.overrideMaterial:null;for(let it=0,St=b.length;it<St;it++){let It=b[it],Ft=It.object,Nt=It.geometry,Gt=It.group,Wt=It.material;Wt.allowOverride===!0&&lt!==null&&(Wt=lt),Ft.layers.test(at.layers)&&ui(Ft,nt,at,Nt,Wt,Gt)}}function ui(b,nt,at,lt,it,St){b.onBeforeRender(S,nt,at,lt,it,St),b.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),it.onBeforeRender(S,nt,at,lt,b,St),it.transparent===!0&&it.side===Se&&it.forceSinglePass===!1?(it.side=Xe,it.needsUpdate=!0,S.renderBufferDirect(at,nt,lt,it,b,St),it.side=kn,it.needsUpdate=!0,S.renderBufferDirect(at,nt,lt,it,b,St),it.side=Se):S.renderBufferDirect(at,nt,lt,it,b,St),b.onAfterRender(S,nt,at,lt,it,St)}function Ln(b,nt,at){nt.isScene!==!0&&(nt=V);let lt=At.get(b),it=p.state.lights,St=p.state.shadowsArray,It=it.state.version,Ft=A.getParameters(b,it.state,St,nt,at),Nt=A.getProgramCacheKey(Ft),Gt=lt.programs;lt.environment=b.isMeshStandardMaterial?nt.environment:null,lt.fog=nt.fog,lt.envMap=(b.isMeshStandardMaterial?kt:Yt).get(b.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&b.envMap===null?nt.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",z),Gt=new Map,lt.programs=Gt);let Wt=Gt.get(Nt);if(Wt!==void 0){if(lt.currentProgram===Wt&&lt.lightsStateVersion===It)return vs(b,Ft),Wt}else Ft.uniforms=A.getUniforms(b),b.onBeforeCompile(Ft,S),Wt=A.acquireProgram(Ft,Nt),Gt.set(Nt,Wt),lt.uniforms=Ft.uniforms;let Vt=lt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=G.uniform),vs(b,Ft),lt.needsLights=Jh(b),lt.lightsStateVersion=It,lt.needsLights&&(Vt.ambientLightColor.value=it.state.ambient,Vt.lightProbe.value=it.state.probe,Vt.directionalLights.value=it.state.directional,Vt.directionalLightShadows.value=it.state.directionalShadow,Vt.spotLights.value=it.state.spot,Vt.spotLightShadows.value=it.state.spotShadow,Vt.rectAreaLights.value=it.state.rectArea,Vt.ltc_1.value=it.state.rectAreaLTC1,Vt.ltc_2.value=it.state.rectAreaLTC2,Vt.pointLights.value=it.state.point,Vt.pointLightShadows.value=it.state.pointShadow,Vt.hemisphereLights.value=it.state.hemi,Vt.directionalShadowMap.value=it.state.directionalShadowMap,Vt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Vt.spotShadowMap.value=it.state.spotShadowMap,Vt.spotLightMatrix.value=it.state.spotLightMatrix,Vt.spotLightMap.value=it.state.spotLightMap,Vt.pointShadowMap.value=it.state.pointShadowMap,Vt.pointShadowMatrix.value=it.state.pointShadowMatrix),lt.currentProgram=Wt,lt.uniformsList=null,Wt}function ys(b){if(b.uniformsList===null){let nt=b.currentProgram.getUniforms();b.uniformsList=gs.seqWithValue(nt.seq,b.uniforms)}return b.uniformsList}function vs(b,nt){let at=At.get(b);at.outputColorSpace=nt.outputColorSpace,at.batching=nt.batching,at.batchingColor=nt.batchingColor,at.instancing=nt.instancing,at.instancingColor=nt.instancingColor,at.instancingMorph=nt.instancingMorph,at.skinning=nt.skinning,at.morphTargets=nt.morphTargets,at.morphNormals=nt.morphNormals,at.morphColors=nt.morphColors,at.morphTargetsCount=nt.morphTargetsCount,at.numClippingPlanes=nt.numClippingPlanes,at.numIntersection=nt.numClipIntersection,at.vertexAlphas=nt.vertexAlphas,at.vertexTangents=nt.vertexTangents,at.toneMapping=nt.toneMapping}function qh(b,nt,at,lt,it){nt.isScene!==!0&&(nt=V),Ct.resetTextureUnits();let St=nt.fog,It=lt.isMeshStandardMaterial?nt.environment:null,Ft=K===null?S.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:vi,Nt=(lt.isMeshStandardMaterial?kt:Yt).get(lt.envMap||It),Gt=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Wt=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Vt=!!at.morphAttributes.position,Qt=!!at.morphAttributes.normal,re=!!at.morphAttributes.color,_e=Xn;lt.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_e=S.toneMapping);let ue=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ce=ue!==void 0?ue.length:0,Ht=At.get(lt),me=p.state.lights;if(Ut===!0&&(H===!0||b!==M)){let Ve=b===M&&lt.id===x;G.setState(lt,b,Ve)}let ee=!1;lt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==me.state.version||Ht.outputColorSpace!==Ft||it.isBatchedMesh&&Ht.batching===!1||!it.isBatchedMesh&&Ht.batching===!0||it.isBatchedMesh&&Ht.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Ht.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Ht.instancing===!1||!it.isInstancedMesh&&Ht.instancing===!0||it.isSkinnedMesh&&Ht.skinning===!1||!it.isSkinnedMesh&&Ht.skinning===!0||it.isInstancedMesh&&Ht.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ht.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ht.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ht.instancingMorph===!1&&it.morphTexture!==null||Ht.envMap!==Nt||lt.fog===!0&&Ht.fog!==St||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==G.numPlanes||Ht.numIntersection!==G.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Wt||Ht.morphTargets!==Vt||Ht.morphNormals!==Qt||Ht.morphColors!==re||Ht.toneMapping!==_e||Ht.morphTargetsCount!==ce)&&(ee=!0):(ee=!0,Ht.__version=lt.version);let Qe=Ht.currentProgram;ee===!0&&(Qe=Ln(lt,nt,it));let Fi=!1,$e=!1,Ms=!1,ge=Qe.getUniforms(),ln=Ht.uniforms;if(wt.useProgram(Qe.program)&&(Fi=!0,$e=!0,Ms=!0),lt.id!==x&&(x=lt.id,$e=!0),Fi||M!==b){wt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(U,"projectionMatrix",b.projectionMatrix),ge.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ye=ge.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,rt.setFromMatrixPosition(b.matrixWorld)),Lt.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ge.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,$e=!0,Ms=!0)}if(it.isSkinnedMesh){ge.setOptional(U,it,"bindMatrix"),ge.setOptional(U,it,"bindMatrixInverse");let Ve=it.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ge.setValue(U,"boneTexture",Ve.boneTexture,Ct))}it.isBatchedMesh&&(ge.setOptional(U,it,"batchingTexture"),ge.setValue(U,"batchingTexture",it._matricesTexture,Ct),ge.setOptional(U,it,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",it._indirectTexture,Ct),ge.setOptional(U,it,"batchingColorTexture"),it._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",it._colorsTexture,Ct));let hn=at.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&k.update(it,at,Qe),($e||Ht.receiveShadow!==it.receiveShadow)&&(Ht.receiveShadow=it.receiveShadow,ge.setValue(U,"receiveShadow",it.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(ln.envMap.value=Nt,ln.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&nt.environment!==null&&(ln.envMapIntensity.value=nt.environmentIntensity),$e&&(ge.setValue(U,"toneMappingExposure",S.toneMappingExposure),Ht.needsLights&&Zh(ln,Ms),St&&lt.fog===!0&&P.refreshFogUniforms(ln,St),P.refreshMaterialUniforms(ln,lt,X,gt,p.state.transmissionRenderTarget[b.id]),gs.upload(U,ys(Ht),ln,Ct)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(gs.upload(U,ys(Ht),ln,Ct),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ge.setValue(U,"center",it.center),ge.setValue(U,"modelViewMatrix",it.modelViewMatrix),ge.setValue(U,"normalMatrix",it.normalMatrix),ge.setValue(U,"modelMatrix",it.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Ve=lt.uniformsGroups;for(let Ye=0,ma=Ve.length;Ye<ma;Ye++){let di=Ve[Ye];vt.update(di,Qe),vt.bind(di,Qe)}}return Qe}function Zh(b,nt){b.ambientLightColor.needsUpdate=nt,b.lightProbe.needsUpdate=nt,b.directionalLights.needsUpdate=nt,b.directionalLightShadows.needsUpdate=nt,b.pointLights.needsUpdate=nt,b.pointLightShadows.needsUpdate=nt,b.spotLights.needsUpdate=nt,b.spotLightShadows.needsUpdate=nt,b.rectAreaLights.needsUpdate=nt,b.hemisphereLights.needsUpdate=nt}function Jh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(b,nt,at){let lt=At.get(b);lt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),At.get(b.texture).__webglTexture=nt,At.get(b.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,nt){let at=At.get(b);at.__webglFramebuffer=nt,at.__useDefaultFramebuffer=nt===void 0};let Kh=U.createFramebuffer();this.setRenderTarget=function(b,nt=0,at=0){K=b,I=nt,N=at;let lt=!0,it=null,St=!1,It=!1;if(b){let Nt=At.get(b);if(Nt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),lt=!1;else if(Nt.__webglFramebuffer===void 0)Ct.setupRenderTarget(b);else if(Nt.__hasExternalTextures)Ct.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(Nt.__boundDepthTexture!==Vt){if(Vt!==null&&At.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(b)}}let Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(It=!0);let Wt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[nt])?it=Wt[nt][at]:it=Wt[nt],St=!0):b.samples>0&&Ct.useMultisampledRTT(b)===!1?it=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?it=Wt[at]:it=Wt,F.copy(b.viewport),Z.copy(b.scissor),O=b.scissorTest}else F.copy(pt).multiplyScalar(X).floor(),Z.copy(xt).multiplyScalar(X).floor(),O=bt;if(at!==0&&(it=Kh),wt.bindFramebuffer(U.FRAMEBUFFER,it)&&lt&&wt.drawBuffers(b,it),wt.viewport(F),wt.scissor(Z),wt.setScissorTest(O),St){let Nt=At.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Nt.__webglTexture,at)}else if(It){let Nt=nt;for(let Gt=0;Gt<b.textures.length;Gt++){let Wt=At.get(b.textures[Gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Gt,Wt.__webglTexture,at,Nt)}}else if(b!==null&&at!==0){let Nt=At.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,at)}x=-1},this.readRenderTargetPixels=function(b,nt,at,lt,it,St,It,Ft=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){wt.bindFramebuffer(U.FRAMEBUFFER,Nt);try{let Gt=b.textures[Ft],Wt=Gt.format,Vt=Gt.type;if(!Lt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=b.width-lt&&at>=0&&at<=b.height-it&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(nt,at,lt,it,mt.convert(Wt),mt.convert(Vt),St))}finally{let Gt=K!==null?At.get(K).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,nt,at,lt,it,St,It,Ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(nt>=0&&nt<=b.width-lt&&at>=0&&at<=b.height-it){wt.bindFramebuffer(U.FRAMEBUFFER,Nt);let Gt=b.textures[Ft],Wt=Gt.format,Vt=Gt.type;if(!Lt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,St.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(nt,at,lt,it,mt.convert(Wt),mt.convert(Vt),0);let re=K!==null?At.get(K).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,re);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ql(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,St),U.deleteBuffer(Qt),U.deleteSync(_e),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,nt=null,at=0){let lt=Math.pow(2,-at),it=Math.floor(b.image.width*lt),St=Math.floor(b.image.height*lt),It=nt!==null?nt.x:0,Ft=nt!==null?nt.y:0;Ct.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,at,0,0,It,Ft,it,St),wt.unbindTexture()};let jh=U.createFramebuffer(),Qh=U.createFramebuffer();this.copyTextureToTexture=function(b,nt,at=null,lt=null,it=0,St=null){St===null&&(it!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=it,it=0):St=0);let It,Ft,Nt,Gt,Wt,Vt,Qt,re,_e,ue=b.isCompressedTexture?b.mipmaps[St]:b.image;if(at!==null)It=at.max.x-at.min.x,Ft=at.max.y-at.min.y,Nt=at.isBox3?at.max.z-at.min.z:1,Gt=at.min.x,Wt=at.min.y,Vt=at.isBox3?at.min.z:0;else{let hn=Math.pow(2,-it);It=Math.floor(ue.width*hn),Ft=Math.floor(ue.height*hn),b.isDataArrayTexture?Nt=ue.depth:b.isData3DTexture?Nt=Math.floor(ue.depth*hn):Nt=1,Gt=0,Wt=0,Vt=0}lt!==null?(Qt=lt.x,re=lt.y,_e=lt.z):(Qt=0,re=0,_e=0);let ce=mt.convert(nt.format),Ht=mt.convert(nt.type),me;nt.isData3DTexture?(Ct.setTexture3D(nt,0),me=U.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(Ct.setTexture2DArray(nt,0),me=U.TEXTURE_2D_ARRAY):(Ct.setTexture2D(nt,0),me=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,nt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,nt.unpackAlignment);let ee=U.getParameter(U.UNPACK_ROW_LENGTH),Qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Fi=U.getParameter(U.UNPACK_SKIP_PIXELS),$e=U.getParameter(U.UNPACK_SKIP_ROWS),Ms=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Vt);let ge=b.isDataArrayTexture||b.isData3DTexture,ln=nt.isDataArrayTexture||nt.isData3DTexture;if(b.isDepthTexture){let hn=At.get(b),Ve=At.get(nt),Ye=At.get(hn.__renderTarget),ma=At.get(Ve.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Ye.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let di=0;di<Nt;di++)ge&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(b).__webglTexture,it,Vt+di),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(nt).__webglTexture,St,_e+di)),U.blitFramebuffer(Gt,Wt,It,Ft,Qt,re,It,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(it!==0||b.isRenderTargetTexture||At.has(b)){let hn=At.get(b),Ve=At.get(nt);wt.bindFramebuffer(U.READ_FRAMEBUFFER,jh),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qh);for(let Ye=0;Ye<Nt;Ye++)ge?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,it,Vt+Ye):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,it),ln?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.__webglTexture,St,_e+Ye):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ve.__webglTexture,St),it!==0?U.blitFramebuffer(Gt,Wt,It,Ft,Qt,re,It,Ft,U.COLOR_BUFFER_BIT,U.NEAREST):ln?U.copyTexSubImage3D(me,St,Qt,re,_e+Ye,Gt,Wt,It,Ft):U.copyTexSubImage2D(me,St,Qt,re,Gt,Wt,It,Ft);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ln?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(me,St,Qt,re,_e,It,Ft,Nt,ce,Ht,ue.data):nt.isCompressedArrayTexture?U.compressedTexSubImage3D(me,St,Qt,re,_e,It,Ft,Nt,ce,ue.data):U.texSubImage3D(me,St,Qt,re,_e,It,Ft,Nt,ce,Ht,ue):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,St,Qt,re,It,Ft,ce,Ht,ue.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,St,Qt,re,ue.width,ue.height,ce,ue.data):U.texSubImage2D(U.TEXTURE_2D,St,Qt,re,It,Ft,ce,Ht,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,ee),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fi),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ms),St===0&&nt.generateMipmaps&&U.generateMipmap(me),wt.unbindTexture()},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&Ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ct.setTextureCube(b,0):b.isData3DTexture?Ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ct.setTexture2DArray(b,0):Ct.setTexture2D(b,0),wt.unbindTexture()},this.resetState=function(){I=0,N=0,K=null,wt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};function Tg(i,t,e){let n=i.geometry,s=n.attributes.position,r=s.count,o=new Float32Array(r),a=e?164:228;for(let l=0;l<r;l++){let c=s.getX(l),h=s.getZ(l),u=75;for(let f=r-a;f<r;f++){let g=c-s.getX(f),v=h-s.getZ(f);u=Math.min(u,g*g+v*v)}let d=Math.sqrt(u);if(!e){d=Math.min(d,Math.hypot(c+35.65,h-10.38)-2.1);for(let[f,g,v]of[[-30.59,13.08,.46],[-34.2,20.1,.38],[-36.62,19,.28]])d=Math.min(d,.45+1.4*(Math.hypot(c-f,h-g)-v))}o[l]=Math.max(0,d),s.setY(l,t+(s.getY(l)-t)*.18)}s.needsUpdate=!0,n.setAttribute("shore",new ve(o,1)),i.castShadow=!1}function Ph(i,t,e,n,s,r,o){let a=[];for(let x of t)for(let M of x.children)if(M.isMesh&&M.material.name==="water"){let F=M.geometry.attributes.position.getX(0)>0,Z=F?.451:.253;Tg(M,Z,F),a.push({mesh:M,pool:F,level:Z,center:M.geometry.boundingSphere.center})}let l=[r,...a.map(x=>x.mesh)];i.traverse(x=>{x.isPoints&&l.push(x)});let c=new Re,h=new Q,u=new Q(0,1,0),d=new dn(o?384:768,o?256:432,{depthBuffer:!0,stencilBuffer:!1}),f=new ne,g=new qe,v=new he,m=new he,p={value:0},D={value:0},C=new ne,S=-1,L=-5,I={surfaceMap:{value:d.texture},surfaceCamera:{value:f},surfaceStrength:p,surfaceY:D};function N(){s.updateMatrixWorld();let x=a.reduce((X,$)=>X.center.distanceToSquared(s.position)<$.center.distanceToSquared(s.position)?X:$),M=x.center.distanceTo(s.position);if(M>85||s.position.y<.8){p.value=0;return}p.value=1-wi.smoothstep(M,54,85);let F=n.frost.value+2*n.night.value+n.track.position.y*4,Z=x.level,O=c.projectionMatrix;if(C.equals(s.matrixWorld)&&F===S&&L===Z&&O.elements[0]===s.projectionMatrix.elements[0]&&O.elements[5]===s.projectionMatrix.elements[5])return;S=F,L=Z,C.copy(s.matrixWorld),D.value=Z,c.position.copy(s.position),c.position.y=2*Z-s.position.y,s.getWorldDirection(h),h.y*=-1,h.add(c.position),c.up.copy(u).applyQuaternion(s.quaternion),c.up.y*=-1,c.lookAt(h),c.updateMatrixWorld(),O.copy(s.projectionMatrix),f.multiplyMatrices(O,c.matrixWorldInverse),g.set(u,-Z-.008).applyMatrix4(c.matrixWorldInverse),v.set(g.normal.x,g.normal.y,g.normal.z,g.constant);let et=O.elements;m.set((Math.sign(v.x)+et[8])/et[0],(Math.sign(v.y)+et[9])/et[5],-1,(1+et[10])/et[14]),v.multiplyScalar(2/v.dot(m)),et[2]=v.x,et[6]=v.y,et[10]=v.z+1,et[14]=v.w,c.projectionMatrixInverse.copy(O).invert();let ht=l.map(X=>X.visible),ct=e.getRenderTarget(),gt=e.shadowMap.autoUpdate;try{l.forEach(X=>X.visible=!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(d),e.render(i,c)}finally{e.setRenderTarget(ct),e.shadowMap.autoUpdate=gt,l.forEach((X,$)=>X.visible=ht[$])}}function K(x){Object.assign(x.uniforms,I),x.vertexShader=`attribute float shore; varying float toBank;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
toBank=shore;`),x.fragmentShader=`varying float toBank; uniform sampler2D surfaceMap; uniform mat4 surfaceCamera; uniform float surfaceStrength, surfaceY;
`+x.fragmentShader,x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    vec2 uvL=wp.xz;
    bool pool=wp.x>0.;
    float tL=uTime;
    vec2 drift=vec2(.64,-.38)*tL;
    float chop=grain(uvL*vec2(1.3,2.25)+drift);
    float swell=grain(uvL*vec2(.63,1.26)-.49*drift);
    vec2 bend=uvL+vec2(swell,chop)*.25;
    vec2 ripples=vec2(grain(bend*vec2(2.3,6.1)+drift),grain(bend.yx*vec2(4.7,2.95)-drift))-.5;
    ripples+=.66*(vec2(chop,swell)-.5);
    vec2 basin=uvL-vec2(10.3,21.2);
    vec2 splash=abs(mat2(.98384,.17903,-.17903,.98384)*basin);
    float jetDist=length(vec2(max(splash.x,splash.y)-2.86,min(splash.x,splash.y)));
    float ring=pool?cos(32.*jetDist-9.2*tL)*exp(-jetDist*3.2):0.;
    vec2 slope=ripples*(pool?.29:.158)+vec2(ring*.24);
    vec3 waterN=normalize(vec3(slope.x,1.,slope.y));
    normal=normalize(mat3(viewMatrix)*waterN);
    vec3 sight=normalize(cameraPosition-wp);
    vec3 ray=reflect(-sight,waterN);
    float caustic=grain(uvL*.95+.28*drift+chop*.41);
    float shallow=1.-smoothstep(.06,pool?.55:2.75,toBank+(.34*caustic-.17));
    vec3 deep=mix(vec3(.017,.057,.102),vec3(.049,.127,.179),.28+chop*.36+swell*.20);
    vec3 shelf=pool?vec3(.085,.17,.19):mix(vec3(.061,.138,.113),vec3(.232,.199,.12),shallow*.83+caustic*.17);
    diffuseColor.rgb=mix(deep,shelf,shallow)*(.86+.32*caustic);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.025,.218,.31),dusk*.45);
  `),x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
    vec4 coord=surfaceCamera*vec4(wp.x,surfaceY,wp.z,1.);
    vec2 mirrorUV=coord.xy/max(.005,coord.w)*.5+.5 + ripples*vec2(.014,.033);
    vec4 imageL=texture2D(surfaceMap,clamp(mirrorUV,.001,.999));
    float live=surfaceStrength*(1.-smoothstep(.45,.50,max(abs(mirrorUV.x-.5),abs(mirrorUV.y-.5))))*(1.-step(.08,abs(wp.y-surfaceY)));
    vec3 sky=mix(vec3(.17,.25,.385),vec3(.02,.08,.142),dusk)*(.71+.46*chop);
    vec3 refl=mix(sky,imageL.rgb+sky*(1.-imageL.a),live);
    float fres=pow(1.-max(0.,dot(sight,waterN)),3.);
    float coeff=clamp(.135+.51*fres+imageL.a*live*(pool?.115:.265),.09,.74);
    vec3 shine=normalize(vec3(-.28,.62,-.71));
    float scatter=pow(max(0.,dot(ray,shine)),50.);
    float glint=pow(max(0.,dot(ray,shine)),580.);
    float ridges=smoothstep(.29,.69,abs(ripples.y+.45*ripples.x));
    vec3 hot=vec3(1.,.916,.74)*(scatter*.195+glint*1.7+ridges*(pool?.36:.08))*(1.-dusk*.77);
    vec3 lampRay=normalize(vec3(-35.65,3.6,10.38)-wp);
    float lampL=max(.0,dot(ray,lampRay));
    vec3 golden=vec3(1.,.665,.29)*(pow(lampL,54.)*.22+pow(lampL,950.)*2.4);
    outgoingLight=mix(outgoingLight,refl,coeff)+hot+golden+vec3(max(0.,ring)*.78);
    #include <opaque_fragment>`)}return{paint:N,setup:K}}function Ih(i,t){let e=document.createElement("canvas");e.width=e.height=1536;let n=e.getContext("2d");n.drawImage(t,0,0,e.width,e.height),n.setTransform(15,0,0,15,768,768);let s=(c,h,u,d,f)=>{let g=n.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,"rgba(15,13,29,"+f+")"),g.addColorStop(.49,"rgba(14,18,31,"+f*.72+")"),g.addColorStop(1,"rgba(13,19,33,0)"),n.save(),n.translate(c,h),n.scale(u,d),n.fillStyle=g,n.fillRect(-1,-1,2,2),n.restore()},r=[[-13.5,20.95,1],[-9.8,18.48],[-6.5,18.8],[.17,27.2,1],[.38,10.7,1],[16.42,12.51,1],[17.6,30.6],[24.1,29.8,1],[24.5,34],[-24.5,35],[-10.9,-10.94],[28.5,-11.23,1]];for(let[c,h,u]of r)s(c,h,1.92,1.85,.26),s(c,h,.72,.72,.42),s(c-.34,h+.29,.81,.84,.28),u&&s(c-1.3,h+1.13,2.32,2.37,.42);let o=6254;function a(){return o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296}for(let[c,h,u,d]of i.trees){s(c,u,d*.36,d*.34,.23),s(c,u,.89,.9,.48),s(c-.31*d,u+.29*d,.49*d,.42*d,.24);for(let f=0;f<22;f++){let g=a()*6.283,v=Math.sqrt(a())*.264*d,m=.5+a()*.83;s(c-.36*d+v*Math.cos(g),u+.32*d+v*Math.sin(g),m,.75*m,.085+a()*.12)}}let l=new Hn(e);return l.flipY=!1,l}function Dh(i,t,e){let n=new Ie;n.name="07  Threadline Flying Club",n.userData.stop=6,n.position.set(60.2,0,-24),i.add(n);let{sin:s,cos:r,sqrt:o,hypot:a,PI:l}=Math,c=2*l,h=734914,u=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,d=_=>_[Math.floor(u()*_.length)],f=(_,T,Y=1)=>_.map((R,z)=>R+T[z]*Y),g=(_,T)=>_.map((Y,R)=>Y-T[R]),v=_=>_.map(T=>T/a(..._)),m=([_,T,Y],[R,z,st])=>[T*st-Y*z,Y*R-_*st,_*z-T*R],p={},D=new zt,C;function S(_){C=p[_]??={xyz:[],rgb:[],ix:[]}}function L([_,T,Y],R){return D.setHex(R),C.xyz.push(_,Y,-T),C.rgb.push(D.r,D.g,D.b),C.xyz.length/3-1}function I(_,T,Y,R){C.ix.push(_,T,Y),R!==void 0&&C.ix.push(_,Y,R)}function N(_,T,Y=!1){let R=_.map(z=>L(z,T));Y&&R.reverse();for(let z=2;z<R.length;z++)I(R[0],R[z-1],R[z])}function K(_,T,Y,R,z){let st=C.xyz.length/3;for(let dt of[-.5,.5])for(let[Rt,Et]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])L(f(f(f(_,T,Rt),Y,Et),R,dt),z);I(st,st+3,st+2,st+1),I(st+4,st+5,st+6,st+7);for(let dt=0;dt<4;dt++){let Rt=(dt+1)%4;I(st+dt,st+Rt,st+Rt+4,st+dt+4)}}let x=(_,T,Y,R,z,st,dt)=>K([_,T,Y],[R,0,0],[0,z,0],[0,0,st],dt);function M(_,T,Y,R,z){let st=g(T,_),dt=v(st),Rt=v(m(dt,Math.abs(dt[2])>.99?[1,0,0]:[0,0,1]));K(f(_,st,.5),Rt.map(Et=>Y*Et),m(dt,Rt).map(Et=>R*Et),st,z)}function F(_,T,Y=!1){for(let R=0;R<_.length;R++){let z=(R+1)%_.length;Y?I(_[R],T[R],T[z],_[z]):I(_[R],_[z],T[z],T[R])}}function Z(_,T,Y=!0,R=!1){let z;for(let st of _){let dt=st.map(Rt=>L(Rt,T));z&&F(z,dt,R),z=dt}Y&&(N(_[0],T,!R),N(_.at(-1),T,R))}function O(_,T,Y,R,z=8,st=Y,dt=!0){let Rt=v(g(T,_)),Et=v(m(Rt,Math.abs(Rt[2])>.99?[1,0,0]:[0,0,1])),ie=m(Rt,Et),$t=(Pe,xe)=>Array.from({length:z},(je,ke)=>f(f(Pe,Et,xe*r(ke*c/z)),ie,xe*s(ke*c/z)));Z([$t(_,Y),$t(T,st)],R,dt)}let et=(_,T)=>Array.from({length:_},(Y,R)=>T(R*c/_)),ht=(_,T,Y,R,z=32)=>et(z,st=>[Y*r(st),_,T-R*s(st)]),ct=(_,T,Y,R,z=26)=>et(z,st=>[_,T+R*r(st),Y+R*s(st)]);function gt(_,T,Y=28,R=!0){Z(_.map(([z,st,dt=2.12])=>ht(z,dt,st,st,Y)),T,R)}let X=16052195,$=15657430,ot=2260870,pt=3117457,xt=1464419,bt=3751486,yt=11450293,Ut=2435371,H=9922626,q=5464152;S("Field"),x(.8,-25,-.382,22,91,.762,11118997),x(.8,-25,.002,22,91,.008,7897923),x(0,6.89,.023,19.88,24.8,.035,12234912),S("Shed");for(let _=-2;_<=2;_++)x(_*3.307,.76,.043,.013,12.55,.004,7695968);for(let _=0;_<4;_++)x(0,-5.48+3.128*_,.043,19.85,.014,.004,7564899);x(0,7.02,.047,17.93,.132,.015,4276540),x(0,6.94,.05,17.93,.018,.014,7895667);for(let _=0;_<57;_++)x(-8.75+_*.308,7.021,.056,.017,.11,.005,7632494);function rt(_,T,Y,R){let z=Math.ceil(a(_-Y,T-R)/2.97);for(let st=0;st<=z;st++){let dt=_+(Y-_)*st/z,Rt=T+(R-T)*st/z;x(dt,Rt,.56,.112,.112,1.112,d([9003837,8478780,9596487])),x(dt,Rt,1.122,.133,.133,.046,10056778)}for(let st of[.43,.9])M([_,T,st],[Y,R,st],.071,.095,9991503)}rt(-9.98,-70.15,-9.98,-5.41),rt(-9.98,-2.7,-9.98,20.18),rt(11.52,-70.15,11.52,20.18),rt(-9.98,-70.15,11.52,-70.15),rt(-9.98,20.18,11.52,20.18);for(let _ of[-1,1])for(let T=-66;T<-5.5;T+=11.8){let Y=_*8.41;O([Y,T,.018],[Y,T,.29],.137,15855584,10,.07),O([Y,T,.29],[Y,T,.335],.083,14211786,10)}let _t=15065558,V=15986144,Mt=13289401,Ot=8872766,U=7.12,Dt=19.18,Bt=9.44;x(0,Dt,2.819,19.02,.135,5.578,_t);for(let _=-22;_<=22;_++)x(_*.423,Dt-.074,2.835,.028,.042,5.58,Mt),x(_*.423,Dt+.076,2.835,.027,.048,5.58,V);for(let _ of[-1,1]){x(_*Bt,13.15,2.824,.142,12.17,5.59,_t);for(let T=0;T<31;T++){let Y=7.29+T*.391;x(_*(Bt+.09),Y,2.831,.043,.049,5.59,V),x(_*(Bt-.08),Y,2.77,.036,.03,5.51,13683903)}for(let T of[7.34,10.24,13.14,16.1,18.99])x(_*9.28,T,2.775,.148,.161,5.46,Ot),M([_*9.255,T,4.45],[_*8.02,T,5.79],.093,.117,Ot);x(_*9.32,13.15,.153,.183,12.016,.211,13221804),x(_*9.085,U,2.853,.796,.58,5.648,V),x(_*8.72,U-.149,2.829,.099,.296,5.606,16775659);for(let T=0;T<4;T++)x(_*(8.933+T*.103),U+.713,2.602,.082,.879,5.092,14275782),x(_*(8.932+T*.103),U+.258,2.602,.016,.019,5.092,Mt);x(_*8.886,U-.312,1.33,.037,.056,.356,8550242),O([_*9.585,18.945,.176],[_*9.585,18.945,5.702],.057,6646112),O([_*9.585,18.945,.176],[_*9.806,18.945,.112],.057,6646112),x(_*9.62,13.174,5.577,.139,12.83,.12,4409923);for(let T=0;T<9;T++)x(_*9.62,7.307+1.474*T,5.541,.203,.042,.115,6711650)}x(-9.565,13.36,1.47,.119,1.825,2.863,V),x(-9.634,13.36,1.448,.037,1.522,2.731,q),x(-9.66,13.36,2.165,.022,1.291,1.003,11978688),x(-9.684,13.36,2.162,.03,.042,1.004,6844263),x(-9.683,13.36,1.64,.037,1.383,.056,4674633),x(-9.922,13.36,.084,.654,1.927,.128,10328977),O([-9.712,12.786,1.195],[-9.712,12.996,1.195],.038,2633513);for(let _ of[U,Dt]){N([[-9.48,_,5.445],[9.48,_,5.445],[0,_,7.608]],_t),x(0,_-.117,5.475,18.693,.321,.372,V);for(let T=-8.96;T<=8.96;T+=.498){let Y=1.963*(1-Math.abs(T)/9.702);Y>.04&&x(T,_-.034,5.58+Y/2,.037,.071,Y,V)}}for(let _ of[7.42,10.24,13.14,16.1,18.95]){x(0,_,5.58,18.47,.147,.176,Ot);for(let T of[-1,1])M([0,_,7.321],[T*9.22,_,5.49],.143,.162,Ot),M([0,_,5.614],[T*4.691,_,6.4],.094,.107,Ot);x(0,_,6.411,.142,.144,1.711,Ot)}for(let _=0;_<8;_++)x(-9.212+_*2.624,18.958,2.715,.154,.183,5.361,Ot);for(let _ of[1.09,3.65,5.235])x(0,19.012,_,18.574,.118,.124,9333061);for(let _ of[-1,1]){let T=(R,z)=>[_*R,z,7.665-.204*R],Y=(R,z,st,dt,Rt,Et,ie=0)=>{let $t=T((R+z)/2,st);$t[2]+=ie,K($t,[z-R,0,-_*.204*(z-R)],[0,dt,0],[0,0,Rt],Et)};Y(.015,9.873,13.081,12.953,.138,5463637);for(let R=0;R<31;R++)Y(.024,9.867,6.635+R*.43,.045,.055,7962742,.09);for(let R of[10.19,15.261]){Y(3.273,7.36,R,.948,.065,9869708,.128),Y(3.382,7.239,R,.855,.046,14080458,.178);for(let z=0;z<4;z++)Y(3.388,7.241,R-.321+z*.215,.024,.014,15855331,.206)}Y(.013,9.884,6.585,.083,.184,V,-.045),Y(.001,9.899,6.578,.133,.042,4344133,.068),Y(.001,9.899,19.587,.144,.113,4410434,.04)}x(0,13.101,7.749,.214,13.142,.117,4015678);for(let _ of[-5.31,.028])x(_,18.901,2.711,2.583,.115,1.479,V),x(_,18.828,2.716,2.36,.035,1.289,13293011),x(_,18.787,2.71,.061,.054,1.311,V),x(_,18.8,1.97,2.764,.27,.071,V);x(5.407,18.824,2.256,3.743,.102,1.935,10975309);for(let _=0;_<8;_++){let T=3.934+_*.378;x(T,18.743,2.309,.045,.062,.481+.14*_%3,bt),x(T,18.712,2.564,.137,.064,.116,yt)}x(5.438,18.099,1.295,4.31,1.115,.129,10843715);for(let _ of[3.505,7.338])for(let T of[17.722,18.491])x(_,T,.634,.109,.109,1.26,Ot);x(5.024,18.058,.636,2.218,.936,1.159,4608070);for(let _=0;_<4;_++)x(5.024,17.557,.248+_*.256,2.091,.05,.225,5528140),x(5.024,17.518,.265+_*.256,.453,.041,.033,10919822);x(5.27,18.238,1.59,1.337,.689,.47,4344648),x(6.629,18.217,1.487,.835,.518,.273,13945007),x(4.069,17.877,1.435,.427,.276,.146,3685433),x(4.069,17.991,1.607,.275,.222,.298,bt);for(let[_,T,Y]of[[-7.959,17.28,.594],[-6.634,17.443,.497],[-7.941,17.294,1.577]]){x(_,T,Y,1.209,1.227,.933,11040842);for(let R of[-.43,.43])x(_+R,T-.612,Y,.091,.049,.921,8410420);M([_-.469,T-.65,Y-.42],[_+.469,T-.65,Y+.42],.041,.094,12621922)}for(let _ of[-1,1]){let T=_*8.857;O([T,8.28,.176],[T,8.28,.984],.174,12532003,14),O([T,8.28,.984],[T,8.28,1.056],.174,11874844,12,.101),O([T,8.28,1.049],[T,8.28,1.135],.052,bt),x(T,8.269,1.137,.19,.083,.042,bt),x(T,8.228,.19,.393,.391,.052,Ut),x(T,7.449,5.12,.164,.174,.194,bt)}x(0,6.739,5.494,3.176,.106,.783,2304810),x(0,6.678,5.493,3.052,.02,.686,16249567),M([0,6.862,6.306],[0,6.284,6.201],.067,.081,bt),O([0,6.28,6.21],[0,6.28,6.086],.088,bt,12,.319),O([0,6.28,6.087],[0,6.28,6.049],.276,16772552,12);let Lt=document.createElement("canvas");Lt.width=768,Lt.height=170;let wt=Lt.getContext("2d");wt.fillStyle="#f6f2e4",wt.fillRect(0,0,768,170),wt.fillStyle="#1e2624",wt.textAlign="center",wt.font="600 65px Arial,sans-serif",wt.fillText("THREADLINE",384,83),wt.font="32px Arial,sans-serif",wt.fillText("F L Y I N G   C L U B",384,138);let qt=new Hn(Lt);qt.colorSpace=Ge,qt.anisotropy=4;let At=new oe(new Gn(3.016,.664),new Cn({map:qt,roughness:.88}));At.name="Threadline \u2022 Flying Club",At.position.set(0,5.494,-6.656),At.userData.stop=6,At.receiveShadow=!0,n.add(At),S("Enamel");let Ct=e?20:32,Yt=[[-3.22,2.12,.554,.578],[-3.125,2.12,.669,.695],[-2.947,2.112,.702,.72],[-2.36,2.102,.712,.729],[-2.04,2.099,.71,.717],[-1.474,2.071,.689,.641],[-1.28,1.903,.688,.486],[-.542,1.844,.704,.473],[.502,1.788,.67,.483],[1.241,1.727,.583,.516],[1.786,1.694,.507,.558],[2.668,1.639,.422,.49],[3.811,1.554,.316,.396],[4.994,1.435,.22,.29],[5.692,1.347,.168,.218],[5.984,1.335,.094,.151],[6.046,1.327,.036,.081]],kt=(_,T,Y=0)=>{let[R,z,st,dt]=Yt[_],Et=(R<-1.4?-.091:R<1.45?.067:.152)+Y;return[T*(st*o(1-Et*Et)+.007),R,z+dt*Et]};Z(Yt.map(_=>ht(..._,Ct)),ot);for(let _ of[-1,1])for(let T=0;T<Yt.length-1;T++){let Y=[kt(T,_,-.156),kt(T+1,_,-.156),kt(T+1,_,.119),kt(T,_,.119)],R=kt(T,_,-.019),z=kt(T+1,_,-.019);N([Y[0],Y[1],z,R],$,_<0),N([R,z,Y[2],Y[3]],$,_<0)}for(let _ of[2,4]){let[T,Y,R,z]=Yt[_];Z([ht(T-.009,Y,R+.005,z+.005,Ct),ht(T+.009,Y,R+.005,z+.005,Ct)],xt,!1);for(let st=0;st<16;st++){let dt=st*c/16;O([R*r(dt),T,Y+z*s(dt)],[(R+.012)*r(dt),T,Y+(z+.012)*s(dt)],.011,yt,5)}}for(let _ of[-1,1]){for(let T=0;T<7;T++){let Y=-2.046+T*.076;O([_*(.654-.007*T),Y,1.835],[_*(.58-.006*T),Y+.006,1.695],.013,1326402,5)}for(let T=0;T<15;T++){let Y=R=>[_*(.673-.014*s(R)),-1.78+.131*r(R),2.347+.134*s(R)];O(Y(T*c/15),Y((T+1)*c/15),.007,2118747,4)}O([_*.263,-2.597,1.586],[_*.305,-2.455,1.215],.064,4407357,9),O([_*.305,-2.455,1.215],[_*.314,-2.124,1.204],.063,5786688,9)}gt([[-3.294,.498],[-3.286,.549],[-3.242,.589],[-3.186,.607]],pt,Ct,!1),gt([[-3.287,.492],[-3.272,.521],[-3.241,.522]],yt,Ct,!1),gt([[-3.277,.491],[-3.192,.498]],1383197,Ct);for(let _=0;_<18;_++){let T=_*c/18,Y=(R,z)=>[R*r(T),z,2.12+R*s(T)];if(O(Y(.168,-3.311),Y(.476,-3.297),.035,9279640,6,.045),_%2===0)for(let R=0;R<4;R++){let z=.32+R*.039;O(Y(z,-3.302),Y(z+.012,-3.302),.058,14014414,7)}}gt([[-3.534,.121],[-3.506,.177],[-3.358,.181],[-3.314,.232],[-3.285,.224]],5659744,24),gt([[-3.671,.024],[-3.648,.095],[-3.602,.136],[-3.542,.151],[-3.517,.156]],10398123,22);for(let _=0;_<3;_++){let T=_*c/3+.121;Z([[.143,.056,.049,0],[.295,.094,.047,-.024],[.682,.144,.037,-.063],[1.027,.124,.028,-.059],[1.246,.082,.021,-.026],[1.353,.025,.012,0]].map(([R,z,st,dt])=>et(10,Rt=>{let Et=z*r(Rt)+dt;return[R*s(T)+Et*r(T),-3.494+st*s(Rt)+Et*(.53-.287*R),2.12+R*r(T)-Et*s(T)]})),15788242)}S("Shed"),x(0,.248,2.123,1.234,2.245,.072,4471857),x(0,-.901,2.385,1.092,.14,.408,4472631);for(let _=0;_<5;_++)O([-.369+_*.187,-.841,2.436],[-.369+_*.187,-.808,2.436],.065,1975332,10);for(let _ of[-.186,.753]){x(0,_,2.235,.708,.569,.13,10251076),K([0,_+.235,2.522],[.704,0,0],[0,.124,0],[0,.129,.641],8934962);for(let T of[-1,1])O([T*.27,_-.248,2.242],[T*.243,_+.132,2.733],.014,13676147,5),O([T*.261,_+.146,2.751],[T*.261,_+.349,2.774],.013,yt,5);O([0,_-.416,2.137],[0,_-.296,2.591],.024,bt)}let E=[[-1.324,2.31],[-.798,2.275],[.322,2.19],[1.223,2.115],[2.137,2.131]],y=[[-.772,3.583],[-.648,3.558],[.363,3.575],[1.172,3.546],[1.536,2.55]],tt=(_,T)=>[_*(T===4?.43:.611),...E[T]],A=(_,T)=>[_*(T===4?.469:.608),...y[T]];for(let _ of[-1,1]){for(let T=0;T<4;T++)S("Glazing"),N([tt(_,T),tt(_,T+1),A(_,T+1),A(_,T)],7968665),S("Enamel"),O(tt(_,T),tt(_,T+1),.047,xt),O(A(_,T),A(_,T+1),.047,bt),O(tt(_,T),A(_,T),T===0?.046:.036,T===0?ot:bt);O(tt(_,4),A(_,4),.038,xt),O(A(_,2),tt(_,4),.025,xt),O(tt(_,2),tt(_,3),.054,ot),O([_*.673,.09,2.162],[_*.673,.264,2.142],.016,yt)}S("Glazing"),N([tt(-1,0),tt(1,0),A(1,0),A(-1,0)],7705751),S("Enamel"),O(tt(-1,0),tt(1,0),.049,xt),O(A(-1,0),A(1,0),.048,bt),O([0,-1.32,2.317],[0,-.772,3.582],.021,xt);for(let _ of[-1,1])N([[0,1.187,3.53],[_*.609,1.166,3.53],[_*.469,1.54,2.551],[0,1.722,2.544]],xt),N([[0,1.722,2.544],[_*.469,1.54,2.551],[_*.427,2.138,2.136],[0,2.587,2.127]],ot);function P(_,T,Y=0){let R=Math.abs(_),z=Math.max(0,(R-6.65)/.66),st=2.181*o(Math.max(7e-4,1-z*z))*(1-.047*R/7.31),dt=.5+.5*r(T),Rt=.083*4*dt*(1-dt),Et=.151*s(T)*(1.26-.64*dt)*(st/2.181),ie=.0075*r(R*13.2)*Math.sin(T);return[_,.145+st*(dt-.5),3.616+.027*R+Rt+Et+ie+Y]}let w=e?14:22,W=_=>et(w,T=>P(_,T));Z([-.758,0,.758].map(W),ot);for(let _ of[-1,1]){let T=[.758];for(let R=0;R<25;R++)T.push(.819+R*.239);T.push(6.65,6.838,7.032,7.174,7.264,7.3,7.31);let Y=T.map(R=>W(_*R));_<0&&Y.reverse(),Z(Y,$),S("Shed");for(let R=0;R<16;R++){let z=3.186+R*.232;O(P(_*z,.975,.008),P(_*(z+.232),.975,.008),.009,7368285,4)}for(let R of[3.186,5.16,6.892])O(P(_*R,0,.006),P(_*R,.498,.006),.009,7761758,5),O(P(_*R,.498,.006),P(_*R,.975,.005),.009,7761758,5);for(let[R,z,st]of[[-.525,-.272,4.641],[.824,.428,4.893]]){let dt=[_*.521,z,1.658],Rt=[_*st,R,3.683];O(dt,Rt,.041,bt,8,.038);let Et=f(dt,g(Rt,dt),.625);O(Et,[Et[0],Et[1]-.043,3.622],.022,3949633,6),O(dt,f(dt,g(Rt,dt),.072),.049,yt,7)}O([_*.531,-1.171,2.362],[_*1.544,-.678,3.642],.031,ot),O([_*.594,1.028,2.044],[_*1.791,.871,3.636],.028,ot),S("Enamel"),O([_*6.937,.146,3.917],[_*6.937,.146,3.988],.054,_<0?1537621:13126451,9,.049),O([_*1.55,-.241,3.775],[_*1.55,-.241,3.861],.082,7829102,10)}Z([[1.26,4.149,5.961],[1.755,4.339,6.126],[2.811,5.024,6.147],[3.746,5.419,6.022],[4.026,5.581,5.931],[4.112,5.696,5.859],[4.119,5.745,5.807]].map(([_,T,Y])=>et(12,R=>[.071*s(R)*(_>4?.59:1),(T+Y)*.5-(Y-T)*.5*r(R),_])),ot);for(let _ of[-1,1])O([_*.064,5.889,1.542],[_*.068,5.825,3.899],.009,xt,5),O([_*.113,5.317,1.42],[_*1.323,5.121,1.663],.026,bt,6);Z([-2.278,-2.221,-1.976,-1.458,0,1.458,1.976,2.221,2.278].map(_=>{let T=Math.abs(_)/2.28,Y=o(1-T*T);return et(14,R=>[_,5.167+.33*T+.826*Y*r(R),1.669+.054*Y*s(R)])}),ot);for(let _ of[-1,1]){let R=_*1.482;O([_*.327,-1.377,1.593],[R,-.825,.576],.042,yt),O([_*.461,.423,1.515],[R,-.825,.576],.041,yt),O([_*.534,-.681,1.721],[_*1.309,-.813,.736],.074,ot,10,.063),O([_*1.244,-.806,.828],[R,-.825,.576],.069,bt),O([_*1.237,-.825,.576],[_*1.662,-.825,.576],.094,bt),Z([[-.164,.219],[-.169,.316],[-.14,.453],[-.088,.51],[-.038,.53],[.038,.53],[.088,.51],[.14,.453],[.169,.316],[.164,.219]].map(([st,dt])=>ct(R+st,-.825,.576,dt,Ct)),3158833);for(let st of[-1,1]){O([R+st*.161,-.825,.576],[R+st*.178,-.825,.576],.223,12959662,20),O([R+st*.178,-.825,.576],[R+st*.195,-.825,.576],.193,ot,18),O([R+st*.195,-.825,.576],[R+st*.237,-.825,.576],.078,bt,12,.067);for(let dt=0;dt<6;dt++){let Rt=-.825+.131*r(dt*c/6),Et=.576+.131*s(dt*c/6);O([R+st*.194,Rt,Et],[R+st*.214,Rt,Et],.014,yt,6)}}S("Shed");for(let st of[-1,1]){let dt=-.825+st*.431;K([R,dt,.116],[.428,0,0],[0,.181,-st*.08],[0,0,.118],13081426),O([R-.221,dt,.087],[R-.299,dt,.061],.012,bt,5)}O([_*.61,.123,1.623],[_*.863,.332,1.16],.022,yt,6),x(_*.873,.354,1.149,.236,.283,.044,bt),S("Enamel")}O([0,4.714,1.286],[0,5.64,.42],.061,bt);for(let _ of[-1,1])O([0,5.539,.504],[_*.131,5.718,.265],.034,bt);Z([[-.079,.147],[-.057,.209],[.057,.209],[.079,.147]].map(([_,T])=>ct(_,5.718,.252,T,15)),2698026),O([-.096,5.718,.252],[.096,5.718,.252],.077,yt,12);let j=-10.03,J=6.31;O([j,J,.064],[j,J,7.047],.067,7633268,12,.046),O([j,J,.021],[j,J,.29],.172,bt,10,.13);let k=(_,T=.414-.27*_)=>et(20,Y=>[j+.38*_+T*r(Y),J-2.554*_,7.108-.132*_-.388*_*_+T*s(Y)]);for(let _=0;_<5;_++)Z([k(_/5),k((_+.5)/5),k((_+1)/5)],_%2?16774372:14976310,!1);Z([k(.98,.136),k(1,.142)],11821607,!1),Z([k(.66,.014),k(.96,.136)],8403737,!1),Z([k(0,.427),k(.013,.423)],14649146,!1);for(let _=0;_<4;_++)O([j,J+.42,7.105],k(0)[_*5],.01,yt,5);S("Meadow");let ut=[3492897,4741926,6320433,6714930,7833411,3230497];for(let _ of[-1,1]){for(let T=0;T<9;T++){let Y=_<0?-9.39:10.82,R=-68+T*8.89+u()*3.6;for(let z=0;z<(e?92:173);z++){let st=u()*c,dt=o(u()),Rt=.541*dt*r(st),Et=(.79+.254*u())*dt*s(st),ie=.06+(.42+.23*u())*o(1-dt*dt),$t=.081+u()*.088,Pe=u()*c,xe=[Y+Rt,R+Et,ie],je=[$t*r(Pe),$t*s(Pe),.121],ke=[$t*.6*s(Pe),-$t*.6*r(Pe),.009];N([f(xe,je,-.72),f(xe,ke),f(xe,je),f(xe,ke,-1)],d(ut))}}for(let T=0;T<(e?820:2070);T++){let Y=_<0?-10.123+u()*1.178:10.01+u()*1.689,R=-70.15+u()*89.49;if(_<0&&R>-5.56)continue;let z=.062+u()*.148;N([[Y,R,.004],[Y+.031,R+.061,.004],[Y+.065*u(),R-.06,z]],d(ut))}}let Tt=new Uint8Array(256*256*4);for(let _=0;_<Tt.length;_++)Tt[_]=u()*256;let mt=new os(Tt,256,256,Je);mt.wrapS=mt.wrapT=Qi,mt.generateMipmaps=!0,mt.magFilter=nn,mt.minFilter=Pn,mt.needsUpdate=!0;let ft=`
 varying vec3 aLocal;
 uniform float aSnow,aDusk;
 uniform sampler2D aGrain;
 vec3 airNoise(vec2 p){return texture2D(aGrain,p/256.).rgb;}
 float airSpot(vec2 p,vec2 r){vec2 q=p/r;return exp(-dot(q,q));}
 `,vt=`
 vec2 p=aLocal.xy;
 vec3 a=airNoise(p*1.35), b=airNoise(p*9.3), c=airNoise(p*41.8);
 float n=(a.x-.5)*.23+(b.z-.5)*.39+(c.x-.5)*.74;
 if(aLocal.z<.019){
   // Pale wheel tracks with slightly wandering, weathered edges.
   float centre=p.x-.19*sin(.073*p.y)-.15-.021*(b.r-.5);
   float tr=abs(abs(centre)-1.49);
   float wheel=(1.-smoothstep(.057,.34,tr))*(.38+a.g*.53)*(1.-smoothstep(-7.5,-5.,p.y));
   float dryPatch=smoothstep(.715,.958,a.y*.72+b.x*.28);
   float border=smoothstep(8.2,10.,abs(p.x-.7));
   vec3 grass=diffuseColor.rgb*(1.+n*1.64+(.11*sin(p.x*1.6)+a.z*.12-.06));
   grass=mix(grass,vec3(.13,.151,.039)*(1.+n),.45*border);
   grass=mix(grass,vec3(.423,.321,.168)*(1.+n),clamp(.61*wheel+.63*dryPatch,0.,.86));
   diffuseColor.rgb=grass*(1.-border*.17);
 }else{
   vec3 slab=diffuseColor.rgb*(1.+n*.39+(a.g-.5)*.112);
   float line=min(abs(abs(p.x)-8.071),abs(p.y+4.398));
   float inBox=step(abs(p.x),8.13)*step(-4.451,p.y)*step(p.y,6.713);
   slab=mix(slab,vec3(.587,.393,.121),inBox*(1.-smoothstep(.028,.075,line))*(.28+.34*b.z));
   float arc=abs(length(p-vec2(-1.31,1.98))-5.893);
   slab*=1.-(1.-smoothstep(.013,.132,arc))*(.074+.126*b.g)*(1.-smoothstep(-3.87,-.86,p.y));
   float wheel=airSpot(vec2(abs(p.x)-1.482,p.y+.825),vec2(.259,.471));
   float shade=.73*wheel+.32*airSpot(p-vec2(.06,.19),vec2(1.19,3.4))
             +.43*airSpot(p-vec2(0.,5.718),vec2(.21,.255))
             +.19*airSpot(p-vec2(.34,.692),vec2(5.801,1.047));
   float wall=min(9.46-abs(p.x),19.18-p.y);
   float inside=smoothstep(6.77,8.7,p.y);
   slab*=1.-clamp(shade+inside*(.132+.4*exp(-abs(wall)*1.76)),0.,.81);
   diffuseColor.rgb=slab;
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.835,.891,.942)*(1.+n*.15),
         aSnow*step(.001,aLocal.z)*(1.-smoothstep(6.48,7.51,p.y))*(aLocal.z>.019?.79:.94));
 `,B=2;for(let[_,T]of Object.entries(p)){let Y=_==="Field",R=_==="Glazing",z=R||_==="Enamel",st=new Me;st.setAttribute("position",new fe(T.xyz,3)),st.setAttribute("color",new fe(T.rgb,3)),st.setIndex(T.ix),st.computeVertexNormals(),st.computeBoundingSphere();let dt=new Cn({name:"Airfield "+_,vertexColors:!0,side:Se,flatShading:!z,roughness:R?.17:z?.31:.88,metalness:z?.18:.015,transparent:R,opacity:R?.36:1,depthWrite:!R});dt.forceSinglePass=!0,dt.customProgramCacheKey=()=>"airfield-"+_,dt.onBeforeCompile=Et=>{Et.uniforms.aSnow=t.frost,Et.uniforms.aDusk=t.night,Et.uniforms.aGrain={value:mt},Et.vertexShader=`varying vec3 aLocal;
`+Et.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
aLocal=vec3(position.x,-position.z,position.y);`);let ie=Y?vt:_==="Shed"?`
    float cover=smoothstep(5.61,5.82,aLocal.z)*smoothstep(.79,.96,abs(normalize(cross(dFdx(aLocal),dFdy(aLocal))).z));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.897,.97),.93*aSnow*cover);
    diffuseColor.rgb*=.965+.07*airNoise(aLocal.xy*9.+aLocal.zz).y;
   `:"";Et.fragmentShader=ft+Et.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ie).replace("#include <opaque_fragment>",`
      float glow=airSpot(aLocal.xy-vec2(0.,6.3),vec2(5.89,4.67));
      outgoingLight+=aDusk*vec3(.736,.398,.135)*glow*(.112+.621*diffuseColor.rgb);
      ${R?"outgoingLight+=vec3(.11,.156,.173)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);":""}
      #include <opaque_fragment>
    `)};let Rt=new oe(st,dt);Rt.name="07  "+_,Rt.userData.stop=6,Rt.castShadow=!R&&!Y&&_!=="Meadow",Rt.receiveShadow=!0,n.add(Rt),B+=T.ix.length/3}return B}function Lh(i,t,e,n){let s={};for(let A of t)for(let P of A.children)P.isMesh&&(s[P.material.name]=P.material);let{stone:r,metal:o,lit:a}=s,l=r.clone();l.name="Roofing",l.roughness=.72,l.customProgramCacheKey=()=>"slate-roughness",l.onBeforeCompile=A=>{r.onBeforeCompile(A),A.fragmentShader=A.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.53+.31*grain(wp.xz*6.0+wp.y*1.75)+.13*grain(wp.xz*35.),.46,.98);`)};let c=15591383,h=16446697,u=12103580,d=2369575,f=3356468,g=Math.PI*2,v=new Map,m=6137,p=0,D,C,S,L,I,N,K,x,M,F,Z=1,O=()=>(m=Math.imul(1664525,m)+1013904223>>>0)/4294967296,et=A=>A[Math.floor(O()*A.length)],ht=[15262160,14933974,14012093,14275004,15788766,14866633,13420731],ct=[10774097,11100232,8866622,9721412,12220258,11364691,10048326],gt=[4280905,4544332,4346695,4740942,4149574,4740938],X=[11555378,11486251,12606784,12077362,11622461,13197638],$=[4739418,4278611,4344663,5133659,4608864],ot=new Map;function pt(A=r){ot.has(A)||ot.set(A,{p:[],a:[],i:[]}),F=ot.get(A)}function xt(A,P,w,W,G){if(C=A,D=t.find(j=>j.name==="04 "+A),!D)throw Error("Missing architectural root: "+A);S=P,L=w,I=W,N=G,bt(0),pt()}function bt(A,P=(A%2?I:N)/2){K=[1,0,-1,0][A],x=[0,1,0,-1][A],M=P}function yt(A,P,w,W,G=1){let j=v.get(W);return j||v.set(W,j=new zt(W)),F.p.push(S+Z*(K*A+x*(M+w)),4.066+Z*(P-4.066),-L+Z*(-x*A+K*(M+w))),F.a.push(j.r*G,j.g*G,j.b*G),F.p.length/3-1}function Ut(){for(let[A,P]of ot){if(!P.i.length)continue;let w=new Me;w.setAttribute("position",new fe(P.p,3)),w.setAttribute("color",new fe(P.a,3)),w.setIndex(P.i),w.computeBoundingSphere();let W=new oe(w,A);W.name=C+" / "+A.name,W.castShadow=W.receiveShadow=A!==a,C==="Clock house"&&(W.userData.stop=5),D.add(W),p+=P.i.length/3}ot.clear()}function H(A){let P=[];D.traverse(w=>{if(!w.isMesh)return;let W=w.geometry,G=W.index.array,j=W.attributes.position.array,J=[];for(let k=0;k<G.length;k+=3){let ut=!0;for(let Tt=k;Tt<k+3;Tt++){let mt=3*G[Tt];if(j[mt+1]<A-.001){ut=!1;break}}ut||J.push(G[k],G[k+1],G[k+2])}G.length!==J.length&&(p-=(G.length-J.length)/3,J.length?W.setIndex(J):P.push(w))});for(let w of P)w.removeFromParent()}let q=(A,P,w,W)=>F.i.push(A,P,w,A,w,W);function rt(A,P,w,W,G,j=1){let J=yt(...A,G,j);yt(...P,G,j),yt(...w,G),yt(...W,G),q(J,J+1,J+2,J+3)}function _t(A,P,w,W){F.i.push(yt(...A,W),yt(...P,W),yt(...w,W))}function V(A,P,w,W,G,j,J){let k=F.p.length/3;for(let ut of[-1,1])yt(A-W/2,P-G/2,w+ut*j/2,J),yt(A+W/2,P-G/2,w+ut*j/2,J),yt(A+W/2,P+G/2,w+ut*j/2,J),yt(A-W/2,P+G/2,w+ut*j/2,J);q(k+3,k+2,k+1,k),q(k+4,k+5,k+6,k+7),q(k,k+4,k+7,k+3),q(k+5,k+1,k+2,k+6),q(k+7,k+6,k+2,k+3),q(k,k+1,k+5,k+4)}function Mt(A,P,w,W,G=6){let j=new Q(...A),J=new Q(...P),k=J.clone().sub(j).normalize(),ut=k.clone().cross(Math.abs(k.y)<.96?new Q(0,1,0):new Q(1,0,0)).normalize(),Tt=k.clone().cross(ut),mt=new Q,ft=F.p.length/3;for(let vt of[j,J])for(let B=0;B<G;B++){let _=g*B/G;mt.copy(vt).addScaledVector(ut,w*Math.cos(_)).addScaledVector(Tt,w*Math.sin(_)),yt(mt.x,mt.y,mt.z,W)}for(let vt=0;vt<G;vt++)q(ft+vt,ft+(vt+1)%G,ft+(vt+1)%G+G,ft+vt+G);for(let vt=1;vt<G-1;vt++)F.i.push(ft,ft+vt+1,ft+vt,ft+G,ft+G+vt,ft+G+vt+1)}function Ot(A,P,w,W,G,j,J,k=ht,ut=.052){if(P-A<.035||W-w<.02)return;let Tt=Math.max(1,Math.round((W-w)/G)),mt=(W-w)/Tt,ft=k===ct?.014:.019;rt([A,w,J],[P,w,J],[P,W,J],[A,W,J],k===ct?7360578:9932672);for(let vt=0;vt<Tt;vt++){let B=w+mt*vt+ft*.5,_=w+mt*(vt+1)-ft*.5,T=A;for(;T<P-.02;){let Y=T===A&&vt%2?.55:1,R=Math.min(P,T+j*Y*(.88+O()*.24));P-R<.21*j&&(R=P);let z=T+ft*.5,st=R-ft*.5,dt=J+ut*(.78+O()*.22),Rt=et(k);rt([z,B,dt],[st,B,dt],[st,_,dt],[z,_,dt],Rt,.948),k!==ct&&(rt([z,_,dt],[st,_,dt],[st,_+ft*.45,J],[z,_+ft*.45,J],Rt),rt([st,B,dt],[st,B,J],[st,_,J],[st,_,dt],Rt),rt([z,B,J],[z,B,dt],[z,_,dt],[z,_,J],Rt),rt([z,B,J],[st,B,J],[st,B,dt],[z,B,dt],Rt,.77)),T=R}}}function U(){function P(w,W,G,j=.032){Mt([0,7.242,w-j],[0,7.242,w],W,G,64)}P(.121,1.112,9932152,.095),P(.157,1.095,14998728,.039),P(.192,1.058,h,.049),P(.225,.947,2368287,.042),P(.234,.891,16643810,.014);for(let w=0;w<60;w++){let W=w*g/60,G=w%5===0,j=G?.022:.009,J=(ut,Tt)=>[Math.sin(W)*ut+Math.cos(W)*Tt,7.242+Math.cos(W)*ut-Math.sin(W)*Tt,.241],k=G?.718:.8;rt(J(k,-j),J(k,j),J(.847,j),J(.847,-j),2697248)}pt(o);for(let[w,W,G,j]of[[-7*Math.PI/24,.519,.034,.256],[Math.PI/2,.717,.024,.289]]){let J=(k,ut)=>[Math.sin(w)*k+Math.cos(w)*ut,7.242+Math.cos(w)*k-Math.sin(w)*ut,j];rt(J(-.074,-G),J(-.074,G),J(W*.87,G*.68),J(W*.87,-G*.68),d),_t(J(.83*W,-G*1.3),J(.83*W,G*1.3),J(W,0),d)}Mt([0,7.242,.251],[0,7.242,.312],.063,d,12),Mt([0,7.242,.31],[0,7.242,.33],.034,11571029,10),pt()}function Dt(){let A=D.getObjectByName("Campanile"),P=new fn().setFromObject(A).getCenter(new Q);for(let j of A.children.slice())j.isMesh&&(p-=j.geometry.index.count/3,j.removeFromParent());S=P.x,L=-P.z,Z=1.12,bt(0,0),V(0,6.491,0,3.219,4.857,3.219,12236201);for(let j=0;j<4;j++){bt(j,1.61),V(0,4.159,.056,3.464,.17,.134,u),V(0,4.244,.065,3.508,.084,.146,h);for(let J of[-1,1]){let k=J===1?.538:-1.673;Ot(k,k+1.135,4.284,5.69,.445,.91,.009),V(.544*J,4.967,.067,.081,1.407,.135,c)}V(0,4.299,.09,1.248,.069,.229,h),V(0,4.964,.006,1.043,1.357,.046,2959649),rt([-.468,4.394,.035],[.46,4.394,.035],[.46,5.599,.035],[-.468,5.599,.035],9600344,.63),V(-.07,4.999,.056,.026,1.233,.038,d),V(0,5.349,.058,.966,.041,.04,d),V(.295,5.078,.083,.148,.032,.03,13544558),V(0,5.682,.082,1.214,.105,.169,h);for(let[J,k,ut,Tt,mt]of[[5.757,.072,3.39,.089,u],[5.846,.079,3.531,.104,c],[5.916,.068,3.467,.055,h]])V(0,J,k,ut,Tt,2*k+.024,mt);Ot(-1.671,1.671,5.94,8.563,.436,.928,.009),U(),V(0,8.534,.057,3.395,.112,.153,c);for(let J=-4;J<=4;J++)V(.355*J,8.627,.109,.141,.168,.188,et(ht));V(0,8.746,.078,3.554,.099,.195,h),V(0,8.853,.092,3.607,.122,.214,c),V(0,8.937,.112,3.693,.064,.252,h),V(0,8.993,.135,3.737,.053,.282,3226677)}pt(l);let w=9.015,W=3.024,G=1.853;for(let j=0;j<4;j++){bt(j,0),_t([-G,w,G],[G,w,G],[0,w+W,0],2635825);for(let J=0;J<10;J++){let k=J/10,ut=(J+1)/10,Tt=w+k*W,mt=w+ut*W,ft=Math.max(1,Math.round((1-k)*6.2));for(let vt=0;vt<ft;vt++){let B=-1+2*vt/ft,_=-1+2*(vt+1)/ft,T=[B*G*(1-k)+.004,Tt,G*(1-k)+.032],Y=[_*G*(1-k)-.004,Tt,G*(1-k)+.032],R=[_*G*(1-ut)-.004,mt-.011,G*(1-ut)+.009],z=[B*G*(1-ut)+.004,mt-.011,G*(1-ut)+.009];J===9?_t(T,Y,[0,w+W,.01],et(gt)):rt(T,Y,R,z,et(gt),.94),rt([T[0],Tt-.019,T[2]-.037],[Y[0],Tt-.019,Y[2]-.037],Y,T,2571058)}}Mt([-G,w,G],[0,w+W,0],.031,4215620)}Mt([0,12.017,0],[0,12.199,0],.049,3423025,10),Mt([0,12.164,0],[0,12.228,0],.074,5592907,10),Z=1,pt()}function Bt(){bt(0),V(0,.063,.368,13.729,.121,.773,u);for(let w=0;w<15;w++)V((w-7)*.907,.136,.355,.893,.065,.735,et(ht));for(let w=0;w<=5;w++){let W=(w-2.5)*2.624;V(W,.235,.454,.434,.137,.411,u),V(W,.335,.454,.374,.071,.364,h);for(let G=0;G<7;G++)V(W,.54+G*.35,.454,.263,.345,.27,et(ht));V(W,2.817,.454,.306,.097,.317,c),V(W,2.912,.454,.384,.105,.372,h),V(W,2.993,.454,.454,.077,.419,u),V(W,3.076,.488,.467,.112,1.017,c)}V(0,3.086,.904,13.71,.124,.336,c);for(let w=0;w<13;w++){let W=(w-6)*1.054,G=W-.522,j=W+.522;rt([G,3.162,1.24],[j,3.162,1.24],[j,3.397,0],[G,3.397,0],et(ht)),V(W,3.084,1.231,1.046,.161,.066,et(ht))}bt(0,0);for(let w=-5;w<=5;w++)for(let W=-7;W<=7;W++){let G=W*.883,j=w*.828;rt([G-.436,4.066,j+.409],[G+.436,4.066,j+.409],[G+.436,4.066,j-.409],[G-.436,4.066,j-.409],et([14407628,14868436,15262940,14933457]))}let A=-4.041,P=-2.294;pt(o),Mt([A,4.069,P],[A,4.123,P],.278,d,12),Mt([A,4.112,P],[A,4.809,P],.044,d,8),Mt([A,4.789,P],[A,4.833,P],.512,d,24);for(let w of[-1,1]){let W=A+w*.886;for(let G of[-1,1]){let j=P+G*.221;Mt([W-w*.235,4.067,j],[W-w*.158,4.537,j],.017,d),Mt([W+w*.238,4.067,j],[W+w*.174,4.549,j],.017,d),Mt([W+w*.174,4.528,j],[W+w*.262,5.069,j],.017,d),Mt([W+w*.181,4.527,j],[W-w*.165,4.527,j],.024,d)}for(let G=0;G<4;G++)V(W+w*(.213+.016*G),4.804+.085*G,P,.034,.052,.447,f);pt();for(let G=-2;G<=2;G++)V(W,4.558,P+.096*G,.428,.035,.083,9858629);pt(o)}pt(),Mt([A,4.829,P],[A,4.852,P],.489,13412206,24),Mt([A+.196,4.851,P+.095],[A+.196,4.98,P+.095],.063,h,10)}function Lt(){for(let A=0;A<4;A++){bt(A);let P=A%2?N:I,w=A%2?3:5,W=(P-(A%2?.36:.48))/w,G=Math.min(1.89,W*.692)/2,j=-P/2-.083;for(let J=0;J<w;J++){let k=(J-(w-1)/2)*W;Ot(j,k-G-.042,.12,3.37,.41,.867,.075),j=k+G+.042,A&&!(A===2&&J===2)&&Ot(k-G-.045,k+G+.045,.12,.312,.2,.851,.041);for(let ut of[-1,1])V(k+(G+.033)*ut,1.798,.066,.068,3.135,.157,c);V(k,3.368,.066,2*G+.27,.123,.23,c)}Ot(j,P/2+.083,.12,3.37,.41,.867,.075),Ot(-P/2-.106,P/2+.106,3.378,3.871,.42,.92,.019),V(0,3.887,.058,P+.23,.096,.147,u),V(0,3.975,.063,P+.29,.09,.184,h),Ot(-P/2-.059,P/2+.059,4.031,4.319,.292,.881,.011)}}xt("Clock house",34.65,-33.3,13.6,9.5),Lt(),Bt(),Dt(),Ut();function wt(A,P=!1){for(let w=0;w<4;w++){bt(w);let W=w%2?N:I;if(V(0,A-.244,.041,W+.168,.095,.094,u),V(0,A-.095,.092,W+.343,.086,.193,c),V(0,A-.019,.115,W+.475,.075,.249,h),P){let G=Math.floor(W/.433);for(let j=0;j<G;j++)V((j-(G-1)/2)*.423,A-.172,.079,.146,.109,.201,c)}}}function qt(A,P,w){V(A,P+.778,w-.456,1.405,1.595,.932,c),V(A,P+.758,w+.015,1.141,1.395,.091,3946803),pt(a),V(A,P+.75,w+.058,1.012,1.253,.026,11374959),pt();for(let W of[-1,1])V(A+W*.638,P+.787,w+.064,.123,1.516,.182,h);V(A,P+.73,w+.101,.048,1.351,.062,c),V(A,P+.853,w+.1,1.078,.043,.063,c),V(A,P+.016,w+.06,1.52,.129,.336,h),V(A,P+1.542,w+.052,1.617,.121,.284,c),_t([A-.802,P+1.6,w+.085],[A+.802,P+1.6,w+.085],[A,P+2.091,w+.085],12366752);for(let W of[-1,1]){let G=A+W*.869;rt([A,P+2.123,w+.22],[G,P+1.61,w+.22],[G,P+1.61,w-1.032],[A,P+2.123,w-1.032],5265249),rt([A,P+2.123,w+.223],[G,P+1.61,w+.223],[G,P+1.526,w+.223],[A,P+2.008,w+.223],h)}}function At(A,P,w,W){V(A,P-.941,w,.684,1.914,.758,c),V(A,P-.203,w,.756,.061,.82,u),V(A,P-.083,w,.778,.131,.869,h);for(let G of[-1,1]){let j=A+G*.154;Mt([j,P-.03,w],[j,P+.37,w],.113,W?7552562:6445904,9),Mt([j,P+.341,w],[j,P+.4,w],.131,W?10047027:7761761,9),Mt([j,P+.398,w],[j,P+.407,w],.082,2368802,9)}}function Ct(A,P=!1){let w=I*.5+.34,W=N*.5+.34,G=P?[[w,W,A+.04],[w-1.07,W-1.07,A+2.656],[w-W+.71,.247,A+3.573]]:[[w,W,A+.04],[w-W+.473,.158,A+2.462]],j=P?$:X;wt(A,P);for(let J=0;J<4;J++){bt(J,0);let k=G.map(([_,T,Y])=>J%2?[T,_,Y]:[_,T,Y]),[ut,Tt,mt]=k[0];pt(),V(0,mt-.081,Tt-.219,ut*2,.146,.438,c),pt(l);for(let _=1;_<k.length;_++){let[T,Y,R]=k[_-1],[z,st,dt]=k[_],Rt=P?_===1?8:6:13,Et=(ie,$t)=>[(T+(z-T)*ie)*$t,R+(dt-R)*ie,Y+(st-Y)*ie];rt(Et(0,-1),Et(0,1),Et(1,1),Et(1,-1),P?3423557:8664869);for(let ie=0;ie<Rt;ie++){let $t=ie/Rt,Pe=(ie+1)/Rt,xe=Math.min(.04,(Pe-$t)*(dt-R)/3),je=Math.max(2,Math.round(2*(T+(z-T)*$t)/(P?.61:.422)));for(let ke=0;ke<je;ke++){let Ni=-1+2*ke/je,Zn=-1+2*(ke+1)/je,ui=Et($t,Ni),Ln=Et($t,Zn),ys=Et(Pe,Zn),vs=Et(Pe,Ni);ui[1]+=xe,Ln[1]+=xe,ui[2]+=.025,Ln[2]+=.025,ys[1]+=.006,vs[1]+=.006,rt(ui,Ln,ys,vs,et(j),.822),rt(Et($t,Ni),Et($t,Zn),Ln,ui,P?3160389:8337701)}}if(!P){let ie=2*Math.floor(T/.314);for(let $t=1;$t<ie;$t++){let Pe=T*(2*$t/ie-1),xe=Math.min(1,(T-Math.abs(Pe))/(T-z)),je=[Pe,R+.044,Y+.033],ke=[Pe,R+(dt-R)*xe+.042,Y+(st-Y)*xe+.031];Mt(je,ke,.048,et(X),5)}}Mt(Et(0,-1),Et(1,-1),P?.062:.093,et(j),7)}let[ft,vt,B]=k.at(-1);if(J===0&&rt([-ft,B,vt],[ft,B,vt],[ft,B,-vt],[-ft,B,-vt],j[0]),J%2===0&&Mt([-ft,B+.018,vt],[ft,B+.018,vt],.065,et(j),7),pt(),P)for(let _ of[-1,0,1])qt(_*(J%2?2.717:3.328),A+.306,Tt-.115)}bt(0,0);for(let J of[-1,1])At(J*I*.265,A+(P?4.104:2.86),J*.782,!P)}function Yt(A,P,w,W,G=!1){V(A,P-.079,W/2,w+.116,.176,W+.092,h),V(A,P-.139,W/2,w+.172,.064,W+.17,u),pt(o);for(let J of[.103,.744,.826])V(A,P+J,W,w+.032,.039,.044,d);let j=Math.ceil(w/.172);for(let J=0;J<=j;J++)V(A+w*(J/j-.5),P+.407,W,.027,.83,.029,d);for(let J of[-1,1]){let k=A+J*w/2;V(k,P+.442,W,.058,.92,.058,d),V(k,P+.917,W,.079,.051,.079,d);for(let ut of[.105,.824])V(k,P+ut,W/2,.034,.038,W,d);for(let ut=1;ut<4;ut++)V(k,P+.428,ut*W/4,.03,.779,.03,d)}if(pt(),G){V(A,P+.482,W-.083,w*.702,.222,.24,5854020);for(let J=-3;J<=3;J++)V(A+J*w*.092,P+.644+O()*.048,W-.08,.24,.156,.207,et([4611638,3560486,5730361]))}}function kt(A=!1){for(let P=0;P<4;P++){let w=P%2?N:I,W=P%2?2:3,G=(w-(P%2?.36:.48))/W;bt(P);for(let j=1;j<=2;j++){let J=4.05+(j-1)*3.65;V(0,J+.023,.042,w+.204,.104,.141,c),V(0,J-.071,.019,w+.102,.065,.123,u);for(let k=0;k<W;k++){let ut=(k-(W-1)/2)*G;j===2&&(P===0&&k===2||P===2&&k===1)||Yt(ut,J+.255,2.168,.623,A&&(k+j+P)%2===0),V(ut,J+3.117,.066,2.011,.118,.177,c);for(let mt of[-1,1])if(A)V(ut+mt*.917,J+1.683,.051,.131,2.787,.135,h);else{let ft=ut+mt*1.152;V(ft,J+1.69,.083,.522,2.702,.082,5137746);for(let vt of[-1,1])V(ft+vt*.235,J+1.694,.128,.046,2.677,.052,3426103);for(let vt=0;vt<14;vt++)V(ft,J+.471+.185*vt,.147,.424,.048,.037,3821888)}}}for(let j of[-1,1]){let J=j*(w/2-.258);for(let k=0;k<24;k++)V(J,.258+.46*k,.068,.389+k%2*.182,.448,.157,et(ht))}}}function E(A){H(A);let P=(j,J,k,ut)=>Ot(j,J,k,ut,.211,.491,.084,ct,.017);for(let j=0;j<4;j++){bt(j);let J=j%2?N:I,k=j%2?2:3,ut=(J-(j%2?.36:.48))/k;for(let mt=0;mt<2;mt++){let ft=mt?4.05:0,vt=mt?7.7:4.05,B=-J/2-.096;for(let _=0;_<k;_++){let T=ut*(_-(k-1)/2);P(B,T-.901,ft+.08,vt-.069),B=T+.901;let Y=ft+(mt?.34:.19),R=vt-(mt?.593:.72);P(T-.903,T+.903,R+.067,vt-.068);for(let z of[-1,1])V(T+z*.839,(Y+R)/2,.089,.089,R-Y+.033,.092,d),V(T+z*.408,(Y+R)/2,.008,.036,R-Y,.06,d);for(let z=1;z<4;z++)V(T,Y+(R-Y)*z/4,.008,1.654,.034,.062,d);V(T,R+.056,.094,1.928,.136,.158,5848374),mt&&V(T,Y-.107,.067,1.847,.176,.128,9783862)}P(B,J/2+.096,ft+.08,vt-.069),V(0,vt-.003,.066,J+.235,.16,.122,7029046)}if(V(0,.161,.114,J+.224,.196,.135,7300184),j%2)continue;_t([-I/2,A,.078],[I/2,A,.078],[0,A+2.704,.078],8013370);for(let mt=0;mt<12;mt++){let ft=I/2*(1-(mt+1)/13);P(-ft,ft,A+mt*.205,A+(mt+1)*.205)}let Tt=(mt,ft,vt)=>[Math.cos(ft)*mt,A+.397+Math.sin(ft)*mt,vt];for(let mt=0;mt<20;mt++){let ft=mt*Math.PI/20,vt=(mt+1)*Math.PI/20;_t(Tt(0,ft,.135),Tt(1.02,ft,.135),Tt(1.02,vt,.135),6641474),rt(Tt(1.05,ft,.196),Tt(1.22,ft,.196),Tt(1.22,vt,.196),Tt(1.05,vt,.196),et(ct)),Mt(Tt(1.024,ft,.178),Tt(1.024,vt,.178),.044,d,6),mt%4===0&&Mt(Tt(0,ft,.162),Tt(.991,ft,.162),.035,d,5)}V(0,A+.386,.162,2.321,.13,.283,3157031)}bt(0,0);let w=I/2+.395,W=N/2+.368,G=A+2.772;pt(l);for(let j of[-1,1]){let J=(k,ut)=>[w*j*k,G-k*2.84,ut];rt(J(0,-W),J(0,W),J(1,W),J(1,-W),3884613);for(let k=0;k<=17;k++){let ut=(2*k/17-1)*W;Mt(J(0,ut),J(1,ut),.028,5398620,6)}V(j*w,A-.056,0,.141,.139,W*2,2896946);for(let k of[-1,1])Mt(J(0,W*k),J(1,k*W),.078,2896946,6)}Mt([0,G,-W],[0,G,W],.093,3094071,8),Mt([1.12,G-.82,-2.85],[1.12,G+.469,-2.85],.177,2831922,10),Mt([1.12,G+.416,-2.85],[1.12,G+.506,-2.85],.25,d,10),pt()}function y(){H(4.05),bt(0,0);let A=7.403;V(0,5.655,0,I,3.284,N,15259837);for(let P=0;P<4;P++){bt(P);let w=P%2?N:I,W=P%2?2:3;V(0,4.087,.101,w+.28,.22,.236,c);for(let G=0;G<W;G++){let j=w*(G-(W-1)/2)/W;if(V(j,5.64,.068,1.718,2.567,.174,h),V(j,5.641,.171,1.446,2.368,.052,7560258),V(j,6.115,.205,1.412,.067,.069,c),V(j,5.641,.203,.058,2.406,.063,c),V(j,6.938,.143,1.899,.134,.317,c),Yt(j,4.378,1.996,.554),P===0){for(let J=0;J<11;J++){let k=j+(J-5)*.235,ut=J%2?7679529:16048060;rt([k-.118,3.156,1.372],[k+.118,3.156,1.372],[k+.118,3.528,0],[k-.118,3.528,0],ut),V(k,3.082,1.374,.235,.151,.029,ut)}for(let J of[-1,1])V(j+J*1.355,1.737,.17,.209,3.21,.325,7089193)}}}Ct(A)}function tt(){bt(0,0);let A=9.312,P=11437145;for(let w of[-2.747,1.241])for(let W of[-2.073,1.069])V(w,(A+6.589)*.5,W,.149,A-6.589,.15,P),V(w,6.751,W,.216,.302,.216,7624251);for(let w of[-2.073,1.069])V(-.751,A,w,4.576,.218,.145,P);for(let w=0;w<10;w++)V(-2.914+.478*w,A+.159,-.508,.144,.16,3.813,12029537);for(let w=0;w<9;w++)V(-1.958+w*.295,A-1.158,-2.05,.141,2.16,.127,8939590)}return xt("West apartments",-28.5,26.9,11.8,10.2),H(11.35),kt(),Ct(11.35),Ut(),xt("East apartments",10.22,24.82,11.8,10.2),H(11.35),kt(!0),Ct(11.35,!0),Ut(),xt("Garden house",-28.58,15.28,10.6,8.2),y(),Ut(),xt("Gallery",-8.6,17.5,11.4,9.3),E(7.7),Ut(),xt("Station house",32.67,17.21,10,8.1),tt(),Ut(),p}var Dn=2*Math.PI,ur=new Q(0,1,0),mn=(i,t,e)=>new Q(i,t,e),pe=(i,t,e)=>mn(Math.cos(i)*e,t,Math.sin(i)*e);function dr(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var Di=class{constructor(){xr(this,"xyz",[]);xr(this,"rgb",[]);xr(this,"indices",[])}add(t,e,n=1){return this.xyz.push(t.x,t.y,t.z),this.rgb.push(e.r*n,e.g*n,e.b*n),this.xyz.length/3-1}connect(t,e,n){for(let s=0;s<n;s++){let r=(s+1)%n;this.indices.push(t+s,t+r,e+r,t+s,e+r,e+s)}}finish(){let t=new Me;return t.setAttribute("position",new fe(this.xyz,3)),t.setAttribute("color",new fe(this.rgb,3)),t.setIndex(this.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}};function hr(i,t,e,n,s,r=0){let o=i.xyz.length/3,a=pe(r,0,1);for(let l=0;l<t.length;l++){let c=t[Math.min(l+1,t.length-1)].clone().sub(t[Math.max(0,l-1)]).normalize();Math.abs(a.dot(c))>.98&&(a=mn(0,1,0)),a.addScaledVector(c,-a.dot(c)).normalize();let h=c.clone().cross(a);for(let u=0;u<n;u++){let d=Dn*u/n,f=Math.cos(3*d+r),g=e[l]*(1+.065*f),v=t[l].clone().addScaledVector(a,g*Math.cos(d)).addScaledVector(h,g*Math.sin(d));i.add(v,s,(.93+.12*f+.1*Math.sin(d*5+.7*l))*(1-.21*(l===0)))}l&&i.connect(o+(l-1)*n,o+l*n,n)}}function Uh(i,t,e,n,s,r,o){let a=e.clone().normalize(),l=mn(-a.z,0,a.x).normalize().applyAxisAngle(a,o),c=l.clone().cross(a),h=t.clone().addScaledVector(e,.45).addScaledVector(c,-n*.26),u=i.add(t,s,r*.52);i.add(h.clone().addScaledVector(l,n),s,r*.91),i.add(t.clone().add(e),s,r*1.36),i.add(h.addScaledVector(l,-n*.83),s,r),i.indices.push(u,u+1,u+2,u,u+2,u+3)}function wg(i,t){let e=new Di,n=dr(18769+i*257),s=[3630135,4352305,4879931,5340471,6919237,8563022].map(a=>new zt(a)),r=4,o=t?2:3;for(let a=0;a<r;a++){let l=i*1.57+a*Dn/3+n()*.64,c=a===3?pe(l,.56,.087):pe(l,.17+.25*n(),.28+.22*n()),h=a===3?mn(0,0,0):pe(i*1.57+Dn,.56,.087).multiplyScalar(.08+.16*n()),u=c.clone().sub(h),d=e.add(h,new zt(5327401));e.add(h.clone().addScaledVector(pe(l+1.57,0,1),.017),new zt(5722413)),e.add(c,new zt(7635266)),e.indices.push(d,d+1,d+2);for(let f=0;f<2*o+1;f++){let g=(f+1)/(2*o+1),v=h.clone().addScaledVector(u,g),m=l+(f%2?1:-1)*(.84+n()*.89)*(f===2*o?.29:1),p=-.53+n()*1.07+g*.41,D=(.166+.121*n())*(t?1.16:1),C=pe(m,p,1).setLength(D),S=Math.min(5,Math.floor(g*2+n()*4));Uh(e,v,C,D*(.228+.128*n()),s[S],.68+.42*g,n()*1.34-.67)}}return e.finish()}function Eg(i,t,e,n){let s=[6509120,5260087,6837825,5392955].map(r=>new zt(r));i.forEach(([r,o,a,l],c)=>{let h=dr(4103+1031*c),u=l-o,d=Dn*h(),f=u*(.226+h()*.078),g=.28+.61*h(),v=.148+h()*.25,m=s[c%4],p=mn(r,o-.014,a),D=pe(d,0,g),C=F=>p.clone().addScaledVector(ur,u*F).addScaledVector(D,F).add(pe(d+1.57,0,v*(Math.sin(F*6.33-.36)+.352)*Math.min(1,F*3.1))),S=u*(.019+.006*h());hr(t,[0,.043,.162,.292,.409,.532,.643,.774,.862].map(C),[1.64,1.16,.95,.84,.68,.53,.38,.2,.064].map(F=>F*S),n?7:11,m,d);let L=o>.17?.313:.14;for(let F=0;F<5;F++){let Z=d+F*Dn/5+h()*.35,O=mn(r,L-.03,a).add(pe(Z,0,.39+h()*.17));hr(t,[C(.063),mn(r,L+.06,a).add(pe(Z,0,.207)),O],[S*.47,S*.64,.021],5,m,Z)}let I=9+Math.floor(3*h()),N=c%4,K=[1.06,.91,1.04,.98][N],x=.88+.23*h(),M=new zt().setRGB(.84+h()*.28,.85+h()*.26,.78+h()*.3);for(let F=0;F<I;F++){let Z=F/(I-1),O=d+F*2.39996+(h()-.5)*.59,et=.264+Z*.37+h()*.04,ht=.496+Z*.353+h()*.093+(N===0&&F<3?.048:0),ct=K*f*(.69+h()*.28)*(1-.76*Z**2),gt=C(et),X=C(ht).add(pe(O,0,ct)),$=gt.clone().lerp(X,.51).add(pe(O+.72,-.125,ct*.106)),ot=$.clone().lerp(X,.55).add(pe(O-1.47,.074,.161));hr(t,[gt,$,ot,X],[S*(.47-.21*Z),S*.277,S*.168,.014],5,m,O);let pt=4+((F+c)%3===1?1:0);for(let xt=0;xt<pt;xt++){let bt=O+xt*2.39996+(.6*h()-.3),yt=xt===0?$:xt===1?ot:X.clone().lerp(ot,.06+.48*h()),Ut=yt.clone().add(pe(bt,.17+h()*.55,(.315+h()*.483)*(1-.4*Z*Z)));F===I-1&&(Ut.y=Math.min(Ut.y,l-.63));let H=yt.clone().lerp(Ut,.55).add(pe(bt+1.52,.028,.105));hr(t,[yt,H,Ut],[.027,.019,.006],4,m,bt);let q=1+(h()<x*.76?1:0)+(h()<x*.34?1:0);for(let rt=0;rt<q;rt++){let _t=rt===0?Ut:rt===1?H:Ut.clone().lerp(H,.46),V=pe(bt+2.24*rt+.27*h(),.14+h()*.97,.48+h()*.49),Mt=(.91+.33*h())*Math.sqrt(u/7.55),Ot=.61+.35*Z+.235*h()+(rt===0?.105:0);e(_t,V,Mt,M,Ot)}}}})}function Ag(i,t,e){let n=i?.children.find(D=>D.isMesh);if(!n)return 0;let s=n.geometry,r=s.getAttribute("position"),o=s.getAttribute("color"),a=s.index.array,l=new Di,c=dr(7291),h=D=>new zt(o.getX(D),o.getY(D),o.getZ(D)),u=D=>mn(r.getX(D),r.getY(D),r.getZ(D)),d=new Map,f=e?11:22,g=0;for(let D=0;D<a.length;){let C=a[D];if(a[D+1]!==C+1||a[D+2]!==C+12||a[D+3]!==C||a[D+4]!==C+12||a[D+5]!==C+11||D+318>a.length){for(let $=0;$<3;$++){let ot=a[D++];d.has(ot)||d.set(ot,l.add(u(ot),h(ot))),l.indices.push(d.get(ot))}continue}let S=($,ot)=>u(C+11*$+(ot+11)%11),L=$=>{let ot=mn(0,0,0);for(let pt=0;pt<11;pt++)ot.add(S($,pt));return ot.multiplyScalar(1/11)},I=L(0),N=L(4),K=L(2),x=N.y-I.y;I.y-=.037*x,N.y+=.067*x;let M=h(C),F=c()*Dn,Z=($,ot)=>{let pt=wi.smoothstep($.y,.112,.225),xt=.071*Math.sin(24*$.y+F+7*$.x-3*$.z)+.043*Math.sin(9*$.z+F+19*$.x),bt=.5+.5*Math.cos(F+10*$.x-7*$.z+4*$.y),yt=M.clone().lerp(new zt(8224844),.28*bt**4*pt);return l.add($,yt,(.55+.5*pt+xt)*ot)},O=[];for(let $=0;$<f;$++){let ot=$*11/f,pt=Math.floor(ot),xt=H=>{let q=S(H,pt),rt=S(H,pt+1);return f===11?q.multiplyScalar(.76).addScaledVector(S(H,pt-1),.12).addScaledVector(rt,.12):$%2===0?q.multiplyScalar(.84).addScaledVector(S(H,pt-1),.08).addScaledVector(rt,.08):q.add(rt).multiplyScalar(.524).addScaledVector(S(H,pt-1),-.024).addScaledVector(S(H,pt+2),-.024)},bt=[I,...[0,1,2,3,4].map(xt),N],yt=new Xs(bt,!1,"centripetal"),Ut=e?9:12;for(let H=1;H<Ut;H++)O[H-1]||(O[H-1]=[]),O[H-1].push(yt.getPoint(H/Ut))}let et=l.xyz.length/3;for(let $=0;$<O.length;$++)O[$].forEach(ot=>Z(ot,.965+.069*c())),$&&l.connect(et+($-1)*f,et+$*f,f);let ht=Z(I,.79),ct=Z(N,1.02),gt=et+(O.length-1)*f;for(let $=0;$<f;$++){let ot=($+1)%f;l.indices.push(ht,et+ot,et+$,ct,gt+$,gt+ot)}let X=mn(K.x+32.5,0,K.z-14.4);if(X.length()>4.9&&x>.35&&c()<.74){let $=X.normalize(),ot=$.clone().cross(ur),pt=K.clone().addScaledVector($,-.16).addScaledVector(ot,.78*x);pt.y=.074;let xt=[5401646,6388790,9938515,7112247].map(yt=>new zt(yt)),bt=.24+c()*.31;for(let yt=0;yt<(e?12:23);yt++){let Ut=c()*Dn,H=pt.clone().add(pe(Ut,0,.14*c())),q=pe(Ut,bt*(.5+.71*c()),.09+.32*c());Uh(t,H,q,.018+c()*.019,xt[yt%4],.71+.47*c(),.82*c()-.41)}}g++,D+=318}if(!g)return 0;let v=l.finish(),m=n.material,p=m.clone();return p.flatShading=!1,p.onBeforeCompile=m.onBeforeCompile,p.customProgramCacheKey=()=>m.customProgramCacheKey()+"-shore",n.geometry=v,n.material=p,n.castShadow=n.receiveShadow=!0,n.userData.roundedStones=g,(v.index.count-a.length)/3}function Cg(i,t,e,n){let s=dr(4975),r=new zt(2308889),o=[12508064,12902804,12377517,15462316].map(h=>new zt(h)),a=[16774090,16776424,15985878,15787455].map(h=>new zt(h)),l=new zt(14788418),c=new zt(4809522);for(let h of i){if(!["Flower border","Azaleas","Green spaces"].includes(h.name))continue;let u=h.name==="Flower border",d=h.name==="Green spaces",f=h.children.find(m=>m.material?.name==="stone")?.geometry;if(!f)continue;let g=f.getAttribute("position"),v=f.getAttribute("color");for(let m=0;m+25<g.count;m++){if(Math.abs(v.getY(m)-r.g)>.001||Math.abs(v.getX(m)-r.r)>.001||Math.abs(v.getZ(m)-r.b)>.001||Math.abs(g.getX(m)-g.getX(m+25))>.002||Math.abs(g.getZ(m)-g.getZ(m+25))>.002||g.getY(m+25)-g.getY(m)<.27)continue;let p=mn(g.getX(m),(g.getY(m)+g.getY(m+25))/2,g.getZ(m)),D=Math.hypot(g.getX(m+9)-p.x,g.getZ(m+9)-p.z),C=u?.42:d?.43:.35,S=s()*Dn,L=(d?4:6)+(s()>.5?1:0),I=o[Math.floor(s()*o.length)];for(let N=0;N<L;N++){let K=S+2.39996*N,x=p.clone().add(pe(K,.017+s()*.097,D*(.27+.41*s()))),M=pe(K,.49+.71*s(),N?.45+.56*s():.11);t(x,M,C*(.86+s()*.61),I,.69+.67*s())}if(!d&&s()<.78){let N=p.clone().add(pe(S,.61*C+.07*s(),.43*D)),K=N.clone().addScaledVector(ur,-.062);hr(e,[p,K],[.009,.006],3,c,S);let x=n?3:6;for(let M=0;M<x;M++){let F=S+2.39996*M,Z=.038+.09*s(),O=N.clone().add(pe(F,.026+s()*.061,Z)),et=a[Math.floor(s()*a.length)],ht=e.add(K,c);e.add(K.clone().add(pe(F+1.57,0,.009)),c);let ct=e.add(O,l);e.indices.push(ht,ht+1,ct);let gt=.019+.024*s();for(let X=0;X<10;X++)e.add(O.clone().add(pe(X*Dn/10,X%2*.016,gt*(X%2?1:.55))),et);for(let X=0;X<10;X++)e.indices.push(ct,ct+(X+1)%10+1,ct+X+1)}}m+=25}}}function Nh(i,t,e,n,s){let r=new Di,o=new Di,a=new Di,l=Array.from({length:s?2:3},()=>[]),c=dr(5581),h=(v,m,p,D,C)=>{let S=new De().setFromUnitVectors(ur,m.normalize());S.multiply(new De().setFromAxisAngle(ur,Dn*c()));let L=new ne().compose(v,S,mn(p,p*(.87+.27*c()),p));l[Math.floor(c()*l.length)].push([L,D.clone().multiplyScalar(C)])};Eg(e.trees,r,h,s);let u=t.find(v=>v.name==="Shoreline stones and reeds"),d=Ag(u,o,s);Cg(t,h,a,s);let f=new qs({vertexColors:!0,side:Se,name:"Broadleaf"});function g(v,m){v.name=m,v.castShadow=v.receiveShadow=!0,v.raycast=()=>{},n.summer.add(v),d+=(v.isInstancedMesh?v.count:1)*v.geometry.index.count/3}r.indices.length&&g(new oe(r.finish(),f),"Plane trees \xB7 boles and branches"),o.indices.length&&g(new oe(o.finish(),f),"Iris and rushes"),a.indices.length&&g(new oe(a.finish(),f),"Azalea flower heads");for(let[v,m]of l.entries()){if(!m.length)continue;let p=new Vs(wg(v,s),f,m.length);m.forEach(([D,C],S)=>{p.setMatrixAt(S,D),p.setColorAt(S,C)}),p.computeBoundingSphere(),g(p,"Plane and azalea shoots "+(v+1))}return d}function Fh(i,t,e,n,s){let r=3913,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=2*Math.PI,l=new Ie,c=new Ie,h=new Ie,u=new Ie,d=new Ie;i.add(h,l,c,u,d);let f={value:1},g={value:1},v={value:0},m=[],p=[],D=[],C=new zt;function S(H,q,rt,_t){return C.setHex(_t),m.push(H,q,rt),p.push(C.r,C.g,C.b),m.length/3-1}function L(H,q,rt,_t){D.push(H,q,rt),_t!=null&&D.push(H,rt,_t)}function I(H,q=!1){if(!m.length)return;let rt=new Me;rt.setAttribute("position",new fe(m,3)),rt.setAttribute("color",new fe(p,3)),rt.setIndex(D),rt.computeVertexNormals();let _t=q?new Mi({vertexColors:!0,side:Se}):new Cn({vertexColors:!0,flatShading:!0,roughness:.86,side:Se}),V=new oe(rt,_t);return V.castShadow=V.receiveShadow=!q,H.add(V),m=[],D=[],p=[],rt.index.count/3}function N(H,q,rt,_t,V,Mt,Ot,U=0){let Dt=m.length/3,Bt=Math.cos(U),Lt=Math.sin(U);for(let wt=0;wt<8;wt++){let qt=_t*((wt&1)-.5),At=V*((wt>>1&1)-.5);S(H+Bt*qt-Lt*At,q+Lt*qt+Bt*At,rt+Mt*((wt>>2)-.5),Ot)}L(Dt,Dt+2,Dt+3,Dt+1),L(Dt+4,Dt+5,Dt+7,Dt+6),L(Dt,Dt+1,Dt+5,Dt+4),L(Dt+2,Dt+6,Dt+7,Dt+3),L(Dt,Dt+4,Dt+6,Dt+2),L(Dt+1,Dt+3,Dt+7,Dt+5)}function K(H,q,rt,_t,V,Mt,Ot,U){let Dt=_t-H,Bt=V-q,Lt=Mt-rt,wt=Math.hypot(Dt,Bt,Lt),qt=Math.hypot(Dt,Lt)||1e-4,At=m.length/3;for(let Ct of[0,1])for(let Yt=0;Yt<5;Yt++){let kt=Ot*Math.cos(Yt*a/5),E=Ot*Math.sin(Yt*a/5);S(H+Ct*Dt+kt*Lt/qt-E*Dt*Bt/(wt*qt),q+Ct*Bt+E*qt/wt,rt+Ct*Lt-kt*Dt/qt-E*Lt*Bt/(wt*qt),U)}for(let Ct=0;Ct<5;Ct++){let Yt=At+Ct,kt=At+(Ct+1)%5;L(Yt,kt,kt+5,Yt+5)}}let x=[],M=[],F=[],Z=[],O=[];function et(H,q,rt,_t,V=1,Mt=0){H.push(q,rt,_t,V,Mt)}for(let[H,q,rt]of t.lamps)et(x,H,q,rt,4.35),O.push([H,rt,6.6,.87]);let ht=t.trees.concat([[6,.1,9.2,11.8]]);function ct(H,q,rt,_t,V){let Mt=_t*(V?.24:.207);N(H,q+_t*.2,rt,Mt*.13,_t*.4,Mt*.13,5452325);for(let Ot=0;Ot<7;Ot++){let Dt=o()*a,Bt=Ot/7,Lt=_t*(.36-Bt*.12),wt=q+_t*(.115+Bt*.815),qt=Mt*(1-.86*Bt),At=[];for(let Ct=0;Ct<19;Ct++){let Yt=Dt+Ct*a/19,kt=qt*(.85+o()*.24+Ct%2*.12);At.push([Math.cos(Yt)*kt,Math.sin(Yt)*kt,Lt*o()*.078])}for(let Ct of[!1,!0]){let Yt=m.length/3;for(let kt=0;kt<3;kt++){let E=[Ct?.949:1,.58,.04][kt],y=wt+[Ct?.121:0,.4,1][kt]*Lt;for(let tt=0;tt<19;tt++){let[A,P,w]=At[tt],W=Ct?kt===0?11782619:kt===1?15135738:16777215:kt===0?1193268:2249287;S(H+A*E,y+w*(2-kt)+(Ct?Lt*(.06+.17*o()):0),rt+P*E,W)}}for(let kt=0;kt<2;kt++)for(let E=0;E<19;E++){let y=Yt+kt*19+E,tt=Yt+kt*19+(E+1)%19;L(y,y+19,tt+19,tt)}}if(V||Ot%2===0&&o()>.38)for(let Ct=0;Ct<(V?24:7);Ct++){let Yt=a*Ct/(V?24:7)+Ot;et(Z,H+qt*1.035*Math.cos(Yt),wt+Lt*(.12+.055*Math.sin(4*Yt)),rt+qt*1.035*Math.sin(Yt),V?1.36:.85,V?Ct%4:0)}}}for(let[H,q,rt,_t]of ht)ct(H,q,rt,_t,H===6);let gt=I(h);for(let[H,q]of[10.9,15.3,19.7,24.1].entries()){let _t=H%2?2445380:10106153;N(q,1,7.8,3.68,2,2.67,7618858),N(q,2.22,7.8,3.95,.22,2.9,4532253);for(let V=-1;V<=1;V+=2){N(q+1*V,2.87,7.8,2.5,.2,3.28,_t,-V*.52),N(q+1*V,2.99,7.8,2.54,.12,3.3,15857407,-V*.52),N(q+1.68*V,1.65,7.8+1.387,.16,1.14,.15,_t);for(let Mt=0;Mt<4;Mt++)N(q+V*.23*Mt,3.4-Mt*.13,7.8+1.35,.3,.32,.12,_t)}N(q,1.05,7.8+1.44,3.7,.17,.68,13871471),N(q,.54,7.8+1.36,3.67,.85,.12,_t);for(let V=0;V<14;V++)N(q-1.59+V*.24,.52,7.8+1.45,.075,.73,.09,12948053),et(Z,q-1.87+V*.287,2.17,7.8+1.65,1.05);for(let V=0;V<7;V++)N(q-1.44+V*.45,1.29,7.8+1.52,.34,.28,.3,[14659659,12334894,2587232][V%3]);O.push([q,7.8+2.2,5.9,1.1])}for(let[H,q]of[[2,13],[20,14],[20,28],[4.1,28.5]])N(H,2.93,q,.095,5.85,.095,4073253),O.push([H,q,4.4,.7]);for(let[H,q,rt,_t]of[[2,13,20,14],[20,14,20,28],[20,28,4.1,28.5],[4.1,28.5,2,13]]){let V;for(let Mt=0;Mt<=20;Mt++){let Ot=Mt/20,U=[H+Ot*(rt-H),5.84-1.58*4*Ot*(1-Ot),q+Ot*(_t-q)];V&&K(...V,...U,.023,4273447),V=U,et(Z,U[0],U[1]-.11,U[2],1.35,Mt%6===0?1:0)}}I(c);for(let H of[10.9,15.3,19.7,24.1])N(H,1.64,9.15,3.11,.98,.087,16761702);for(let H=0;H<5;H++){let q=H*a/5,rt=(_t,V)=>S(6+Math.sin(V)*_t,12.87+Math.cos(V)*_t,9.2,16768882);L(rt(1.08,q),rt(.48,q+a/10),rt(0,q),rt(.48,q-a/10))}I(c,!0),et(Z,6,12.87,9.2,4,0),O.push([6,9.2,6,1.3]);for(let H of[-1,1]){for(let q=0;q<46;q++)et(M,-23+q,8.72,.5+H*1.91,1.06),et(M,23-q,8.72,-38.5-H*1.91,1.06);for(let q=0;q<62;q++){let rt=q*Math.PI/62,_t=19.5+H*1.91;et(M,23+_t*Math.sin(rt),8.72,-19+_t*Math.cos(rt),1.06),et(M,-23-_t*Math.sin(rt),8.72,-19-_t*Math.cos(rt),1.06)}}for(let H=0;H<50;H++){let q=H*a/50;et(x,10.3+3.94*Math.cos(q),.38,21.2+3.94*Math.sin(q),1.35,3)}for(let H=0;H<16;H++){let q=H*a/16;et(x,-34.7+2.66*Math.cos(q),3.38,9.35+2.66*Math.sin(q),1.6)}O.push([10.3,21.2,7.1,.88],[-34.7,9.35,6,.9]);let X=document.createElement("canvas");X.width=X.height=768;let $=X.getContext("2d");$.fillStyle="black",$.fillRect(0,0,768,768);for(let[H,q,rt,_t]of O){let V=384+H*7.5,Mt=384+q*7.5,Ot=$.createRadialGradient(V,Mt,0,V,Mt,rt*7.5);Ot.addColorStop(0,"rgba(255,255,255,"+_t+")"),Ot.addColorStop(.4,"rgba(255,255,255,"+.44*_t+")"),Ot.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Ot,$.fillRect(V-60,Mt-60,120,120)}let ot=new Hn(X);ot.flipY=!1;function pt(H,q,rt=0){let _t=new Me,V=[],Mt=[];for(let Dt=0;Dt<H.length;Dt+=5)V.push(...H.slice(Dt,Dt+3)),Mt.push(H[Dt+3],H[Dt+4]);_t.setAttribute("position",new fe(V,3)),_t.setAttribute("sizeType",new fe(Mt,2));let Ot=new sn({uniforms:{clock:v,dusk:f,screen:{value:1}},transparent:!0,blending:nr,depthWrite:!1,vertexShader:`
   attribute vec2 sizeType;
   uniform float screen, clock;
   varying float tint;
   void main(){
    vec3 p=position;tint=sizeType.y;
    ${rt===1?"p.y=mod(p.y-clock*(1.4+sizeType.y*1.6),41.)-0.4;p.x+=sin(p.y*.19+position.z)*.62+cos(clock*.49+position.x);p.z+=1.2*cos(clock*.42+position.x);":""}
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(sizeType.x*screen*projectionMatrix[1][1]/(-mv.z),${rt===1?"1.1,4.2":"3.,108."});
   }`,fragmentShader:`
    varying float tint;
    uniform float dusk;
    void main(){
     float r=length(gl_PointCoord-.5)*2.;
     ${rt===1?"gl_FragColor=vec4(vec3(.85,.936,1.),(1.-smoothstep(.1,1.,r))*(.39+tint*.48));":`
     vec3 c=tint<.5?vec3(1.,.52,.16):tint<1.5?vec3(1.,.15,.036):tint<2.5?vec3(.18,1.,.67):vec3(.29,.71,1.);
     float d=(1.-smoothstep(.025,.205,r))*1.5+.6*pow(max(0.,1.-r),3.);
     if(r>1.)discard;gl_FragColor=vec4(c*max(1.,d),min(1.,d)*dusk);`}
    }`}),U=new Hs(_t,Ot);U.frustumCulled=!1,U.raycast=()=>{},U.renderOrder=9,U.onBeforeRender=()=>{Ot.uniforms.screen.value=n.domElement.height*.5},q.add(U)}pt(x,i),pt(Z,c);let xt=11/19.5,bt=Math.sqrt(1-xt*xt);for(let H=0;H<=32;H++){let q=H*14.4/32-7.2,rt=-4.4;et(M,34+bt*q-xt*rt,11.565,-19+19.5*bt-xt*q-bt*rt,1.18)}pt(M,d);let yt=e.find(H=>H.name==="Tram 01");pt([2.74,.78,.67,3.4,0,2.74,.78,-.67,3.4,0],yt);for(let H=0;H<(s?1800:3900);H++)et(F,o()*112-56,o()*41,o()*109-55,o()*.235+.12,o());pt(F,l,1);function Ut(H,q){f.value=H?1:0,g.value=q?1:0,l.visible=h.visible=c.visible=q,u.visible=!q}return{weather:Ut,night:f,frost:g,time:v,radiance:ot,track:d,lead:yt,coniferCount:gt,summer:u}}function Oh(i,t,e,n,s,r,o){let a=new zs,l={value:0},c=location.search.includes("audit"),h=new ha({canvas:e("stage"),antialias:!0,powerPreference:"high-performance",alpha:!0});h.setPixelRatio(Math.min(o?1.45:1.65,devicePixelRatio)),h.shadowMap.enabled=!0,h.shadowMap.type=er;let u=new Re(39.47,1,.13,660),d=(X,$,ot)=>new Q(X,ot,-$),f=new t(u,h.domElement);f.maxPolarAngle=Math.PI*.49,f.maxDistance=290,f.minDistance=1.8,f.enableDamping=!0,f.dampingFactor=.097,f.zoomSpeed=.83,f.screenSpacePanning=!1,a.background=null,performance.mark("renderer-created");let g=new Qs(16775149,2.8);g.position.copy(d(52,42,94)),g.target.position.set(7,0,0),a.add(g,g.target),g.shadow.mapSize.setScalar(Math.min(h.capabilities.maxTextureSize,o?1536:3072)),Object.assign(g.shadow.camera,{left:-83,right:83,top:80,bottom:-80,near:14,far:222}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.016,g.shadow.bias=-155e-6,g.shadow.radius=o?1.45:2.95,g.shadow.intensity=.79,g.castShadow=!0;let v=new Ks(15397119,15063499,1.04);a.add(v);let m=new oe(new Gn(1500,1500),new Ys({opacity:.26,color:5064272}));m.rotation.x=-Math.PI/2,m.position.y=-.78,m.receiveShadow=!0,a.add(m);let p=Ih(s,i),D=s.materials.map(X=>{let $=X.name,ot=X.pbrMetallicRoughness,pt=$==="clear",xt=new Cn({flatShading:!0,vertexColors:!0,side:Se,name:$,metalness:ot.metallicFactor,roughness:ot.roughnessFactor,transparent:pt,opacity:ot.baseColorFactor[3],depthWrite:!pt});$==="lit"&&xt.emissive.setRGB(.55,.36,.132),pt&&(xt.opacity=.19,xt.forceSinglePass=!0,xt.emissive.setRGB(.11,.14,.16));let bt={road:[8,.27],grass:[18,.4],tile:[6,.14],pave:[6,.12],stone:[9,.045]}[$];return xt.customProgramCacheKey=()=>$,xt.onBeforeCompile=yt=>{yt.uniforms.uTime=l,yt.uniforms.dusk=L.night,yt.uniforms.frost=L.frost,yt.uniforms.lamps={value:L.radiance},yt.fragmentShader=`uniform float frost,dusk;uniform sampler2D lamps;
`+yt.fragmentShader;let Ut=!["clear","lit","water","glass","road","metal"].includes($);yt.fragmentShader=yt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 normW=normalize(cross(dFdx(wp),dFdy(wp)));
 float top=smoothstep(.61,.97,normW.y);
 float d=grain(wp.xz*2.4)*.19+.81;
 ${Ut?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.927,1.)*d,frost*top*.92);":""}
 ${$==="water"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.044,.34,.54),dusk*.67);":""}
`),yt.fragmentShader=yt.fragmentShader.replace("#include <opaque_fragment>",`
 float lightGauss=texture2D(lamps,wp.xz/102.4+.5).r;
 outgoingLight+=dusk*vec3(.94,.405,.095)*lightGauss*(1.-smoothstep(.1,3.9,wp.y))*mix(vec3(.16),diffuseColor.rgb,.83);
 ${$==="water"?"outgoingLight+=dusk*vec3(.018,.119,.19)*d;":""}
 ${$==="glass"?"outgoingLight+=dusk*vec3(1.,.4,.088)*(.22+.6*step(.41,hashTL(floor(wp.xz*.6)+floor(wp.y/3.3))));":""}
 #include <opaque_fragment>
`),yt.uniforms.contactTex={value:p},yt.fragmentShader=`uniform sampler2D contactTex;
`+yt.fragmentShader.replace("#include <opaque_fragment>",`if(wp.y<.66)outgoingLight*=mix(texture2D(contactTex,wp.xz/102.4+.5).rgb,vec3(1.),smoothstep(.13,.66,wp.y));
#include <opaque_fragment>`),yt.vertexShader=`varying vec3 wp;
`+yt.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
wp = (modelMatrix * vec4(position,1.)).xyz;`),yt.fragmentShader=`uniform float uTime; varying vec3 wp;
float hashTL(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float grain(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hashTL(q),hashTL(q+vec2(1,0)),f.x),mix(hashTL(q+vec2(0,1)),hashTL(q+vec2(1,1)),f.x),f.y);}
`+yt.fragmentShader,bt&&(yt.fragmentShader=yt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 u=(wp.xz+wp.y*.27)*`+bt[0].toFixed(2)+"; diffuseColor.rgb*=1.+(grain(u)+grain(u*3.7)+.6*grain(u*.1)-1.3)*"+bt[1].toFixed(3)+";")),($==="tile"||$==="pave"||$==="grass")&&(yt.fragmentShader=yt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float mottling=grain(wp.xz*.63)+.55*grain(wp.xz*2.1)-.775;
 diffuseColor.rgb*=1.+mottling*${$==="grass"?".42":".15"};
 ${$==="tile"?"vec2 seam=abs(fract((wp.xz-vec2(10.3,21.2))/vec2(1.092,1.117))-.5);diffuseColor.rgb*=1.-.155*smoothstep(.48,.5,max(seam.x,seam.y));":""}
 ${$==="pave"?"if(wp.x>-16.35&&wp.x<43.39&&wp.z>3.88&&wp.z<41.32){vec2 b=wp.xz*vec2(2.1,3.8);b.x+=mod(floor(b.y),2.)*.5;vec2 seam=abs(fract(b)-.5);float tone=grain(floor(b));diffuseColor.rgb*=mix(vec3(.40,.31,.279),vec3(.84,.754,.66),tone)*(1.-.21*smoothstep(.43,.5,max(seam.x,seam.y)));}":""}
 `)),$==="water"&&I.setup(yt),(pt||$==="glass")&&(yt.fragmentShader=yt.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vec3(.27,.32,.35)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
#include <opaque_fragment>`))},xt}),C=0,S=s.nodes.map(X=>{let $=new Ie;if($.name=X.name,X.mesh!=null)for(let ot of s.meshes[X.mesh].primitives){let pt=new Me;pt.setAttribute("position",new ve(r(ot.attributes.POSITION),3)),pt.setAttribute("color",new ve(r(ot.attributes.COLOR_0),4,!0)),pt.setIndex(new ve(r(ot.indices),1)),C+=pt.index.count/3,pt.computeBoundingSphere();let xt=new oe(pt,D[ot.material]);xt.castShadow=xt.material.name!=="clear",xt.receiveShadow=!0,$.add(xt)}return $});s.nodes.forEach((X,$)=>X.children?.forEach(ot=>S[$].add(S[ot]))),s.scenes[0].nodes.forEach(X=>a.add(S[X])),performance.mark("meshes-ready");let L=Fh(a,s,S,h,o);C+=L.coniferCount,Nh(a,S,s,L,o),Lh(a,S,L,o),Dh(a,L,o);let I=Ph(a,S,h,L,u,m,o);C=0,a.traverse(X=>{X.isMesh&&X!==m&&(C+=(X.geometry.index?.count||X.geometry.attributes.position.count)/3*(X.isInstancedMesh?X.count:1))});let N=s.animations?.[0],K=N?.channels.map(X=>{let $=N.samplers[X.sampler];return{g:S[X.target.node],a:r($.output),q:X.target.path==="rotation"}})||[],x=new De,M=new Q;function F(X){l.value=X,L.time.value=X;let $=X%64*15,ot=Math.floor($),pt=$-ot;for(let xt of K)xt.q?xt.g.quaternion.fromArray(xt.a,4*ot).slerp(x.fromArray(xt.a,4*ot+4),pt):xt.g.position.fromArray(xt.a,3*ot).lerp(M.fromArray(xt.a,3*ot+3),pt)}let Z=[[[85,-132,69],[14,-11.2,.35],35.9],[[19.85,-41.6,15.15],[10.3,-20.5,.79],38.2],[[-24.05,-26.6,9.7],[-33.9,-13.85,1.42],40.5],[[-14,-16,17],[-4.5,9.5,8.65],40],[[51.9,-23.5,18.5],[34.15,2.05,9.9],36],[[50.7,-57.6,17.6],[34.65,-33.3,4.5],36.75],[[43.384,8.863,10.519],[58.195,27.827,2.6],32.874],[[0,-1.03,157],[0,-1,0],36.6],[[60.295,-84.472,43],[9.607,-14.89,0],39.47],[[-38,-32,9],[-34,-11,2.3],35],[[32,-38,13],[10.3,-21.2,.9],33],[[-62,91,55],[0,0,1],40],[[41,-25,15],[28,1,10.6],32]],O=[[0,61,-86,43.8,9.6,-14.9,0],[1.5,52,-75,37,10,-15,0],[3,33,-55,24.5,10,-18,0],[4.5,19.2,-41.4,14.8,10.3,-20.3,.7],[5.45,12,-36.7,12.4,7,-19,.6],[6.06,-2,-30,9.7,-9,-16.7,2.1],[6.65,-13,-30,9.35,-26,-13,2.1],[7.6,-24.8,-26.2,8.54,-34,-12,1.57],[8.7,-32.4,-20.75,9.25,-34.4,-9.6,2.4],[9.7,-37,-12.5,10.9,-29,-3,5.32],[10.55,-35.6,-5.8,14.7,-16,.24,9.9],[11.6,-26,-2.8,14.44,-5.7,.54,10.23],[12.6,-11,-3.72,14.26,15,1.25,9.9],[13.6,5.5,-6.18,14.62,28,1.37,10.22],[14.48,19,-6.9,14.72,33.3,1.9,10.75],[15.51,32.9,-10.9,14.45,34.6,2,10.68],[16.64,43.6,-11.84,14.1,35.1,2,10.53],[17.5,51.2,-22.6,18.5,31.41,1.4,8.06],[18.5,65,-42,27.3,23.74,-6.9,4.77],[19.45,72,-65,38.4,15.33,-11.32,2.1],[20.8,70,-87.7,45.2,10,-14.7,0],[22,78,-104,54,19,-10,0],[23.4,80,-74,38,44,2,1.4],[25,62,-32,20,58,17,2.1],[26.8,56.6,1.65,10,60,26.8,2.4],[28.45,54,9.8,7.1,60.2,25.7,2.4],[30.35,43.384,8.863,10.519,58.195,27.827,2.6],[31.7,48,-11,23,49,18,2.1],[33.1,60,-83,49,25,-3,1],[34.5,85,-132,69,12,-5.5,.35]];function et(X){let $=0;for(;$<O.length-2&&X>O[$+1][0];)$++;let ot=O[Math.max(0,$-1)],pt=O[$],xt=O[$+1],bt=O[Math.min(O.length-1,$+2)],yt=xt[0]-pt[0],Ut=Math.max(0,Math.min(1,(X-pt[0])/yt)),H=Ut*Ut*(3-2*Ut),q=pt.map((rt,_t)=>rt*(1-H)+xt[_t]*H+(xt[_t]-ot[_t])/(xt[0]-ot[0])*yt*Ut*(Ut-1)**2+(bt[_t]-pt[_t])/(bt[0]-pt[0])*yt*Ut*Ut*(Ut-1));u.position.copy(d(q[1],q[2],q[3])),f.target.copy(d(q[4],q[5],q[6])),u.fov=2*Math.atan(Math.tan((39.45-4.45*Math.max(0,Math.min(1,(X-22)/4)))*Math.PI/360)*Math.max(1,1.68/u.aspect))*180/Math.PI,u.updateProjectionMatrix()}let ht=new $s,ct=[null,/^05 Fountain/,/^06 Water garden|^Lakeside pavilion/,/^Threadline viaduct|^Tram /,/^Threadline station/,/^04 Clock house/];for(let X of S){let $=ct.findIndex(ot=>ot&&ot.test(X.name));$>0&&X.traverse(ot=>{ot.isMesh&&(ot.userData.stop=$)})}function gt(X,$){ht.setFromCamera({x:X,y:$},u);let ot=[];return a.traverseVisible(pt=>{pt.isMesh&&pt!==m&&ot.push(pt)}),ht.intersectObjects(ot,!1)[0]?.object.userData.stop||0}return{scene:a,renderer:h,cam:u,ctl:f,v:d,views:Z,nodes:S,mats:D,tracks:K,update:F,guide:et,sun:g,hemi:v,count:C,floor:m,lake:I,pick:gt,season:L}}var Bh={type:"change"},Lc={type:"start"},kh={type:"end"},da=new si,zh=new qe,Rg=Math.cos(70*wi.DEG2RAD),we=new Q,Ke=2*Math.PI,ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dc=1e-6,fa=class extends tr{constructor(t,e=null){super(t,e),this.state=ae.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ai.ROTATE,MIDDLE:ai.DOLLY,RIGHT:ai.PAN},this.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new De,this._lastTargetPosition=new Q,this._quat=new De().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cs,this._sphericalDelta=new cs,this._scale=1,this._panOffset=new Q,this._rotateStart=new Xt,this._rotateEnd=new Xt,this._rotateDelta=new Xt,this._panStart=new Xt,this._panEnd=new Xt,this._panDelta=new Xt,this._dollyStart=new Xt,this._dollyEnd=new Xt,this._dollyDelta=new Xt,this._dollyDirection=new Q,this._mouse=new Xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ig.bind(this),this._onPointerDown=Pg.bind(this),this._onPointerUp=Dg.bind(this),this._onContextMenu=zg.bind(this),this._onMouseWheel=Ng.bind(this),this._onKeyDown=Fg.bind(this),this._onTouchStart=Og.bind(this),this._onTouchMove=Bg.bind(this),this._onMouseDown=Lg.bind(this),this._onMouseMove=Ug.bind(this),this._interceptControlDown=kg.bind(this),this._interceptControlUp=Vg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bh),this.update(),this.state=ae.NONE}update(t=null){let e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ke:n>Math.PI&&(n-=Ke),s<-Math.PI?s+=Ke:s>Math.PI&&(s-=Ke),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=we.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(da.origin.copy(this.object.position),da.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(da.direction))<Rg?this.object.lookAt(this.target):(zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),da.intersectPlane(zh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dc||this._lastTargetPosition.distanceToSquared(this.target)>Dc?(this.dispatchEvent(Bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ke/60*this.autoRotateSpeed*t:Ke/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Pg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ig(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Dg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kh),this.state=ae.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Lg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ae.DOLLY;break;case ai.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ae.ROTATE}break;case ai.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ae.PAN}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Lc)}function Ug(i){switch(this.state){case ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ng(i){this.enabled===!1||this.enableZoom===!1||this.state!==ae.NONE||(i.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kh))}function Fg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Og(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ci.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ae.TOUCH_ROTATE;break;case ci.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ae.TOUCH_PAN;break;default:this.state=ae.NONE}break;case 2:switch(this.touches.TWO){case ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ae.TOUCH_DOLLY_PAN;break;case ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ae.TOUCH_DOLLY_ROTATE;break;default:this.state=ae.NONE}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Lc)}function Bg(i){switch(this._trackPointer(i),this.state){case ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ae.NONE}}function zg(i){this.enabled!==!1&&i.preventDefault()}function kg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}async function Vh(i){let t=new Image;t.src=Oc;let e=t.decode(),n=await fetch("./assets/winter.bin");if(!n.ok)throw Error("\u6A21\u578B\u8BF7\u6C42\u5931\u8D25");let s=[],r=n.body.getReader(),o=Number(n.headers.get("content-length"))||696955,a=0;for(;;){let{value:L,done:I}=await r.read();if(I)break;s.push(L),a+=L.byteLength;let N=Math.min(89,Math.round(a/o*89));i("amount").textContent=N+"%",i("bar").style.width=N+"%"}i("msg").textContent="\u6B63\u5728\u642D\u5EFA\u5C0F\u57CE";let l=await new Response(new Blob(s).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),c=new DataView(l).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(l,4,c))),u=4+c;function d(L,I){let N=new Uint8Array(l,u,L*I*4),K=new Int32Array(L*I);for(let x=0;x<4*I;x++)for(let M=0,F=x>>2;M<L;M++,F+=I)K[F]|=N[x*L+M]<<x%4*8;for(let x=I;x<K.length;x++)K[x]+=K[x-I];return u+=N.length,K}let f=Float32Array.from(d(h.n,3),L=>L/2e3),g=Uint16Array.from({length:256},(L,I)=>Math.round(65535*(I<11?I/255/12.92:((I/255+.055)/1.055)**2.4))),v=new Uint16Array(h.n*4),m=new Uint8Array(l,u,h.n*3);for(let L=0;L<h.n;L++){for(let I=0;I<3;I++)v[L*4+I]=g[m[I*h.n+L]];v[L*4+3]=65535}u+=m.length;let p=new Uint32Array(d(h.l,1).buffer),D=[],C=0,S=0;for(let L of h.meshes)for(let I of L.primitives)D.push(f.subarray(C*3,(C+I.n)*3),v.subarray(C*4,(C+I.n)*4),p.subarray(S,S+I.l)),C+=I.n,S+=I.l;for(let L of h.animations[0].channels){let I=961*(L.target.path==="rotation"?4:3)*4;D.push(new Float32Array(l.slice(u,u+I))),u+=I}if(u!==l.byteLength)throw Error("\u6A21\u578B\u6821\u9A8C\u672A\u901A\u8FC7");return i("amount").textContent="96%",i("bar").style.width="96%",await e,performance.mark("geometry-decoded"),Oh(t,fa,L=>i(L==="stage"?"canvas":L),l,h,L=>D[L],matchMedia("(max-width:760px)").matches)}var jt=i=>document.getElementById(i),pr=[["\u5168\u666F","\u68A7\u6850\u73AF\u7EBF","\u4ECE\u55B7\u6CC9\u5E7F\u573A\u51FA\u53D1\uFF0C\u6CBF\u7740\u9AD8\u67B6\u7A7F\u8FC7\u73BB\u7483\u8F66\u7AD9\u3002\u9053\u8DEF\u4E1C\u4FA7\uFF0C\u8349\u5730\u5C3D\u5934\u7684\u673A\u5E93\u524D\u505C\u7740\u4E00\u67B6\u9752\u7EFF\u8272\u5C0F\u98DE\u673A\u3002"],["\u5E7F\u573A","\u6C34\u4ECE\u54EA\u91CC\u843D\u4E0B\uFF1F","\u770B\u55B7\u6CC9\u4E0A\u5C42\u7684\u77F3\u7897\u3002\u56DB\u675F\u6C34\u6CBF\u5F27\u7EBF\u843D\u56DE\u6C60\u5185\uFF0C\u5728\u6C34\u9762\u4E0A\u7559\u4E0B\u56DB\u7EC4\u7EC6\u5C0F\u7684\u6CE2\u7EB9\u3002",[10.3,-21.2,1.92],"\u55B7\u6CC9\u5E7F\u573A"],["\u6C34\u69AD","\u6E56\u8FB9\u7684\u516B\u89D2\u4EAD","\u6CBF\u6C60\u5CB8\u8F6C\u5230\u4EAD\u5B50\u80CC\u9762\uFF0C\u53EF\u4EE5\u770B\u89C1\u6728\u6865\u4E0E\u6B65\u9053\u76F8\u63A5\u3002\u516B\u6839\u6728\u67F1\u56F4\u51FA\u89C2\u666F\u53F0\uFF0C\u5C4B\u9876\u7531\u4E00\u5708\u5708\u6536\u7A84\u7684\u91D1\u5C5E\u677F\u62FC\u6210\u3002",[-35.65,-10.38,4.3],"\u6E56\u5FC3\u6C34\u69AD"],["\u8F68\u9053","\u6CBF\u7740\u9AD8\u67B6\u8D70","\u4E24\u6BB5\u76F4\u8F68\u7531\u534A\u5F84 19.5 \u7C73\u7684\u5F2F\u9053\u8FDE\u63A5\u3002\u987A\u7740\u8F68\u6795\u770B\u5411\u8FDC\u5904\uFF0C\u53EF\u4EE5\u627E\u5230\u5217\u8F66\u4E0A\u65B9\u7684\u63A5\u89E6\u7EBF\u3002",[-3,-.5,9.1],"\u9AD8\u67B6\u73AF\u7EBF"],["\u8F66\u7AD9","\u5F2F\u9053\u4E0A\u7684\u8F66\u7AD9","\u5217\u8F66\u9760\u7AD9\u65F6\uFF0C\u4E09\u8282\u8F66\u53A2\u5404\u81EA\u671D\u5411\u4E0D\u540C\u7684\u65B9\u5411\u3002\u8F6C\u5230\u7AD9\u53F0\u5916\u4FA7\uFF0C\u89C2\u5BDF\u73BB\u7483\u62F1\u9876\u4E0B\u7684\u5F27\u5F62\u7AD9\u53F0\u548C\u4E24\u6BB5\u697C\u68AF\u3002",[34,2.9,14.6],"\u73BB\u7483\u8F66\u7AD9"],["\u949F\u697C","\u5C4B\u9876\u4E0A\u7684\u56DB\u9762\u949F","\u5854\u697C\u4ECE\u4F4E\u77EE\u7684\u8857\u89D2\u5EFA\u7B51\u4E0A\u5347\u8D77\u3002\u7ED5\u5230\u80CC\u9762\uFF0C\u80FD\u770B\u89C1\u53E6\u5916\u4E24\u53EA\u8868\u76D8\uFF0C\u65F6\u95F4\u90FD\u505C\u5728\u5341\u70B9\u4E00\u523B\u3002",[34.43,-31.66,12.8],"\u949F\u697C"],["\u673A\u573A","\u8349\u5730\u5C3D\u5934\u7684\u98DE\u884C\u4FF1\u4E50\u90E8","\u6CBF\u6728\u680F\u671B\u5411\u673A\u5E93\u3002\u767D\u8272\u673A\u7FFC\u4E0B\uFF0C\u659C\u6491\u8FDE\u7740\u9752\u7EFF\u673A\u8EAB\u3002\u8F6C\u5230\u673A\u7FFC\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u89C1\u5E93\u95E8\u5185\u7684\u5DE5\u4F5C\u53F0\u3002",[60.2,24,3.3],"\u8349\u5730\u673A\u573A"]],Nc=matchMedia("(prefers-reduced-motion:reduce)").matches,mr=jt("stage"),Li=jt("canvas"),an=!1,hi=!1,qn=!1,gr=0,le,Ee=0,Ue=!1,wn=!Nc,ze=!1,fr=!1,on=!1,Tn=0,Be=26.85,gn=null,Ui=0;function Wh(i,t,e,n){let s=document.createElement("button");return s.innerHTML=i,s.className=t,s.onclick=n,jt(e).appendChild(s),s}var Xh=pr.map((i,t)=>Wh("<i>0"+(t+1)+"</i>"+i[0],"stop","stops",()=>En(t))),Yh=pr.map((i,t)=>t?Wh("<small>"+i[4]+"</small>","tag","labels",()=>En(t)):null);function cn(){function i(t,e,n,s){jt(t).setAttribute("aria-pressed",String(e)),n&&jt(t).querySelector("use").setAttribute("href","#"+n),s&&(jt(t).querySelector("span").textContent=s)}i("tour",Ue,Ue?"pause":"play",Ue?"\u9000\u51FA\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8"),i("run",wn,wn?"pause":"play",Ue?wn?"\u6682\u505C\u5BFC\u89C8":"\u7EE7\u7EED\u5BFC\u89C8":wn?"\u5217\u8F66\u8FD0\u884C\u4E2D":"\u7EE7\u7EED\u8FD0\u884C"),i("snow",hi,null,hi?"\u51AC\u96EA":"\u76DB\u590F"),i("ride",an,null,an?"\u9000\u51FA\u8DDF\u8F66":"\u8DDF\u968F\u5217\u8F66"),i("spin",qn),i("layer",on),i("hot",fr),i("light",ze,ze?"moon":"sun",ze?"\u591C\u666F":"\u65E5\u5149"),document.body.classList.toggle("dark",ze),jt("seasonName").textContent=hi?"WINTER LINE":"SUMMER LINE",Ue||(jt("progress").style.width="0"),jt("heading").textContent=Ee?pr[Ee][1]:hi?"\u51AC\u65E5\u5E02\u96C6":"\u68A7\u6850\u73AF\u7EBF",jt("copy").textContent=pr[Ee][2],jt("num").textContent="0"+(Ee+1)+" / 07",Xh.forEach((t,e)=>{t.classList.toggle("on",e===Ee),Ee===e?t.setAttribute("aria-current","step"):t.removeAttribute("aria-current")}),document.body.classList.toggle("close",an||Ue||Ee!==0)}cn();jt("labels").hidden=!0;function Uc(i){return 360/Math.PI*Math.atan(Math.tan(le.views[i][2]*Math.PI/360)*Math.max(i===0?on?1.09:1:.96,(i===0?1.67:i===6?1.48:i===5?1.02:1.2)/le.cam.aspect))}function En(i,t=!1){if(an=!1,qn=!1,gr=0,Ue=!1,Ee=i,(i===3||i===4||i===6)&&(on=!1),cn(),!le)return;let{views:e,v:n,cam:s,ctl:r}=le,o=e[i],a=n(...o[0]),l=n(...o[1]);on&&(a.y+=13,l.y+=6),t||Nc?(gn=null,s.position.copy(a),r.target.copy(l),s.fov=Uc(i),s.updateProjectionMatrix(),r.update()):gn={from:s.position.clone(),dist:s.position.distanceTo(a),start:performance.now(),old:r.target.clone(),angle:s.fov,pos:a,target:l,fov:Uc(i)},Ae=!0}function Hh(){if(!le)return;let{cam:i,renderer:t}=le,e=mr.clientWidth,n=mr.clientHeight;i.aspect=e/n,t.setSize(e,n,!1),i.fov=Uc(Ee),gn&&(gn.fov=gn.angle=i.fov),i.updateProjectionMatrix(),Ae=!0}function _r(){an&&(an=!1,cn()),qn&&(qn=!1,cn()),Ue&&(Ue=!1,cn()),gn=null,Ae=!0}function Fc(){if(!le)return;le.season.weather(ze,hi);let{sun:i,hemi:t,mats:e,floor:n}=le;i.intensity=ze?1.68:2.96,i.color.set(ze?9154303:16775149),t.intensity=ze?.91:1.24,t.color.set(ze?7838168:15397119),t.groundColor.set(ze?7230079:15063499),n.material.opacity=ze?.43:.37;for(let s of e)s.name==="lit"&&s.emissive.setRGB(...ze?[1.65,.626,.117]:[.55,.36,.132]),s.name==="clear"&&s.emissive.setRGB(...ze?[.76,.37,.09]:[.11,.14,.16]);Ae=!0}function Hg(){let{cam:i,v:t}=le,e=fr&&!an&&!Ue&&!gn&&Ee===0;if(jt("labels").hidden=!e,!e)return;i.updateMatrixWorld();let n=mr.clientWidth,s=mr.clientHeight,r=[],o=n<670;for(let a of[6,4,2,5,1,3]){let l=t(...pr[a][3]);(a===4||a===3)&&(l.y+=Tn*10),l.project(i);let c=(1+l.x)*n/2,h=(1-l.y)*s/2,u=Yh[a],d=l.z>1||l.z<-1||c<49||c>n-50||h<66||h>s-42||c<n*.28&&h<148||o&&a===3||r.some(([f,g])=>Math.abs(f-c)<(o?68:88)&&Math.abs(g-h)<55);u.hidden=d,d||(u.style.transform="translate3d("+c.toFixed(1)+"px,"+h.toFixed(1)+"px,0)",r.push([c,h]))}}var Ae=!0;function Gh(i){if(!le||document.hidden)return;let t=Math.max(0,Math.min(.25,(i-Ui)/1e3));Ui=i;let{cam:e,ctl:n,renderer:s,scene:r,update:o,guide:a,nodes:l}=le;if(wn&&(Be+=t),an){o(Be);let h=le.season.lead;e.position.copy(le.v(-10,-7.1,6.85).applyQuaternion(h.quaternion)).add(h.position),n.target.copy(le.v(1.85,0,1.14).applyQuaternion(h.quaternion)).add(h.position),e.fov=e.aspect<1?66:52,e.updateProjectionMatrix()}if(qn){let h=e.position.clone().sub(n.target),u=h.x,d=h.z,f=Math.cos(.19*t),g=Math.sin(.19*t);h.x=u*f-d*g,h.z=u*g+d*f,e.position.copy(n.target).add(h),Ae=!0}if(Ue)if(Be>=34.5)En(0);else{a(Be),jt("progress").style.width=Be/34.5*100+"%";let h=Be<3?0:Be<6.45?1:Be<10?2:Be<14.3?3:Be<18.1?4:Be<20.2?5:Be<23.4?0:Be<32.1?6:0;h!==Ee&&(Ee=h,cn())}if(gn){let h=gn,u=Math.min(1,Math.max(0,(i-h.start)/1250)),d=u*u*(3-2*u);n.target.lerpVectors(h.old,h.target,d),e.position.lerpVectors(h.from,h.pos,d),e.position.y+=Math.sin(d*Math.PI)*h.dist*.157,e.fov=h.angle+(h.fov-h.angle)*d,e.updateProjectionMatrix(),u>=1&&(gn=null),Ae=!0}Math.abs(Tn-Number(on))>.001?(Tn=Nc?Number(on):Tn+(Number(on)-Tn)*(1-Math.exp(-6*t)),Ae=!0):Tn=Number(on);let c=n.update();if(!(!wn&&!Ae&&!c)){o(Be);for(let h of l)h.name==="Threadline viaduct"||h.name==="Threadline station"?h.position.y=10*Tn:h.name.startsWith("Tram ")&&(h.position.y+=10*Tn);le.season.track.position.y=10*Tn,Hg(),le.lake.paint(),s.render(r,e),Ae=!1}}jt("spin").onclick=()=>{let i=!qn;_r(),qn=i,cn(),Ae=!0};for(let[i,t]of[...Yh.entries(),...Xh.entries()])t&&(t.addEventListener("pointerenter",e=>{!Ue&&e.pointerType==="mouse"&&(gr=i,Ae=!0)}),t.addEventListener("pointerleave",()=>{gr=0,Ae=!0}));var xs=null;Li.addEventListener("pointerdown",i=>{xs=i.isPrimary?[i.clientX,i.clientY]:null});Li.addEventListener("pointercancel",()=>xs=null);Li.addEventListener("pointerup",i=>{if(!xs||!le||i.button!==0||Math.hypot(xs[0]-i.clientX,xs[1]-i.clientY)>4)return;let t=Li.getBoundingClientRect(),e=le.pick(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height);e&&En(e),xs=null});jt("snow").onclick=()=>{hi=!hi,Fc(),cn()};jt("ride").onclick=()=>{if(an){En(0);return}_r(),on=!1,Tn=0,Ee=0,an=!0,wn=!0,Ui=performance.now(),cn(),Ae=!0};jt("retry").onclick=()=>location.reload();jt("light").onclick=()=>{ze=!ze,cn(),Fc()};jt("hot").onclick=()=>{fr=!fr,fr&&(Ee!==0||Ue||an)&&En(0),cn(),Ae=!0};jt("layer").onclick=()=>{on=!on,En(0)};jt("home").onclick=()=>{on=!1,En(0)};jt("run").onclick=()=>{wn=!wn,cn(),Ae=!0};jt("tour").onclick=()=>{if(Ue){_r();return}an=!1,qn=!1,gr=0,Ue=!0,on=!1,Be=0,wn=!0,gn=null,Ui=performance.now(),Ee=0,cn(),Ae=!0};jt("fullscreen").onclick=async()=>{let i=document.body;if(document.fullscreenElement){await document.exitFullscreen();return}if(i.classList.contains("full")){i.classList.remove("full");return}try{await document.documentElement.requestFullscreen()}catch{i.classList.add("full")}};document.addEventListener("fullscreenchange",()=>document.body.classList.toggle("full",!!document.fullscreenElement));function pa(i){if(!le)return;_r();let{cam:t,ctl:e}=le,n=t.position.clone().sub(e.target),s=Math.max(e.minDistance,Math.min(e.maxDistance,n.length()*i));t.position.copy(e.target).add(n.setLength(s)),e.update(),Ae=!0}jt("near").onclick=()=>pa(.78);jt("far").onclick=()=>pa(1/.78);Li.ondblclick=()=>jt("home").click();document.addEventListener("visibilitychange",()=>{Ui=performance.now(),Ae=!0});addEventListener("keydown",i=>{i.ctrlKey||i.altKey||i.metaKey||(i.key==="Escape"&&!document.fullscreenElement&&document.body.classList.remove("full"),(i.key==="ArrowRight"||i.key==="ArrowLeft")&&(i.preventDefault(),En((Ee+(i.key==="ArrowRight"?1:6))%7)),/^[1-7]$/.test(i.key)&&En(+i.key-1),i.code==="Space"&&i.target.tagName!=="BUTTON"&&(i.preventDefault(),jt("run").click()),(i.key==="+"||i.key==="=")&&pa(.8),i.key==="-"&&pa(1.25),i.key==="Home"&&(i.preventDefault(),jt("home").click()))});async function Gg(){le=await Vh(jt);let{ctl:i,renderer:t}=le;i.addEventListener("start",_r),i.addEventListener("change",()=>{Ae=!0}),i.enablePan=!0,i.maxDistance=260,i.minDistance=3,new ResizeObserver(Hh).observe(mr),Hh(),Fc(),En(Ee,!0),Li.addEventListener("webglcontextlost",e=>{e.preventDefault(),jt("loading").hidden=!1,jt("msg").textContent="\u4E09\u7EF4\u89C6\u56FE\u5DF2\u4E2D\u65AD",jt("retry").hidden=!1}),Li.addEventListener("webglcontextrestored",()=>location.reload()),location.search.includes("inspect")&&(window.threadlineInspect=()=>({eye:le.cam.position.toArray(),target:le.ctl.target.toArray(),nodes:le.nodes.length,triangles:le.count,time:Be,layer:Tn,shot:Ee,auto:Ue,night:ze,active:wn,spinning:qn,snow:hi,riding:an,settled:!gn,highlight:gr||(Ue?0:Ee),draws:t.info.render.calls})),performance.mark("paint-start"),Ui=performance.now(),Gh(Ui),document.body.classList.add("ready"),jt("loading").hidden=!0,t.setAnimationLoop(Gh),performance.mark("threadline-interactive")}Gg().catch(i=>{console.error(i),jt("msg").textContent="\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6A21\u578B\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C WebGL \u652F\u6301",jt("retry").hidden=!1,jt("amount").hidden=!0});
