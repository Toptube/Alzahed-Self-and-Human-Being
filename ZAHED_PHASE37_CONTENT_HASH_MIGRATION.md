# سجل ترحيل بصمات المحتوى — المرحلة السابعة والثلاثون (`v37.0.0`)

## 1. سلسلة خطوط الأساس المقفلة (`v29` – `v37`)
| الإصدار | الملف | عدد المدخلات المقفلة | بصمة الملف `SHA-256` |
| :--- | :--- | :---: | :--- |
| `v29.0.0` | `scripts/locked-baseline-v29.json` | 45 | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` |
| `v31.0.0` | `scripts/locked-baseline-v31.json` | 52 | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` |
| `v32.0.0` | `scripts/locked-baseline-v32.json` | 64 | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` |
| `v33.0.0` | `scripts/locked-baseline-v33.json` | 73 | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` |
| `v34.0.0` | `scripts/locked-baseline-v34.json` | 82 | `3cd054746436b438ef1c09ec7c9971953f42c86fdc29429517dbb93d06684741` |
| `v35.0.0` | `scripts/locked-baseline-v35.json` | 90 | `d0f5b0961cbda8d25a119cdb95287368c2bb5f0ca6d90fb8301e31af94ae89fe` |
| `v36.0.0` | `scripts/locked-baseline-v36.json` | 100 | `f6f43c5f1947a9419a114f888e5b0fa8369c438ca6ff71c86c1550e582a03883` |
| **`v37.0.0`** | **`scripts/locked-baseline-v37.json`** | **134** | **`a268a01687766169a16136f17f757883ac0fe94ed5d4c66b0bbe9b8d803561e7`** |

- جميع ملفات `locked-baseline-v29..v36.json` محفوظة دون أي تعديل (`0` انحراف في البصمات).
- **تداخل الدفعة الأولى (34 مقالة) مع `locked-baseline-v36.json`:** **`0`** مقالة (صفر!).
- أضاف `v37.0.0` بصمات `34` مقالة معاد تأليفها إلى `100` بصمة سابقة = **`134` مقالة محمية ببصمة `SHA-256`**، مع استمرار اختبار كشف التلاعب واختبار عدم الإنذار الكاذب.
- سجل الترحيل الآلي الكامل: `scripts/reauthor-migration-v37.json` (`SHA-256: 55654aa7052483b0066150eb76cd9f229a73b16f2a9577fd64c02ba0405b3bd1`).

## 2. جدول البصمات قبل وبعد إعادة التأليف (`34` مقالة — الدفعة الأولى)
| المعرّف | الكتاب | الحساسية | الأقسام | `SHA-256` القديم (`v36`) | `SHA-256` الجديد (`v37`) |
| :--- | :---: | :---: | :---: | :--- | :--- |
| `M01.B03.C01.S01.A06` | `M01.B03` | `standard` | 2 → 4 | `b7cb5f317ccb641a348b47cde50f5bd21d853148cb050f08a1bcf9f0996108a3` | `60207d89d5c22506e40f9e93eb196a4291bf504fa1f691cd0fdc485c38ee48b1` |
| `M01.B03.C01.S01.A07` | `M01.B03` | `standard` | 1 → 4 | `343d3dd2a193ab83cb526fbb5c5d7f7b0dc3cc5f942115afbc475ad354ae1ec2` | `0b5f3b31a70f683e6f321eab4f127aeea71ad88003397510cb309c000608d1c7` |
| `M01.B03.C02.S01.A01` | `M01.B03` | `standard` | 1 → 4 | `fe65bee1c8266d74bad7fcbef0bc122c2f53fcf68642d268de4e7632303db103` | `8f52344f51449cfffdc6155e968e665ebe14066f0d17834e9e86f72c1b69c0a4` |
| `M01.B05.C01.S01.A02` | `M01.B05` | `standard` | 4 → 4 | `f825e12a0a50feea60010c2df063218185f1dcace7988dfb80e438c70bc63bc4` | `716a09742de7a12edd7eb2ec825f1fb96c8e67bfc51da2b0107af0e2b4ab74e1` |
| `M01.B05.C01.S01.A03` | `M01.B05` | `standard` | 4 → 4 | `6b85187aab0381b9ba081c4fc2a7bbca972e1df491ae2c697e767e55e1ea8964` | `6face2f2a907486c180c719c353007bd1d9d4bd54840c618f5e481e88a6a83df` |
| `M01.B05.C01.S01.A04` | `M01.B05` | `standard` | 4 → 4 | `15d7e3f8457c4a8c4a1032952986eb44e63f959b36cc797f92433eeb5f6126e5` | `843275d04e9cb85fa56871998a927897b5de5fa03d7ddfdad6da7c89e3c6d1b8` |
| `M01.B05.C01.S01.A05` | `M01.B05` | `standard` | 4 → 4 | `49831763ec897cf0762927a118e8a6a9eca7bb0c77308ec52330fb387d6c3862` | `22d2d50685c05fa17c2101c0086f78aae37ba86c1ed9ea47e500f12f12a37a62` |
| `M01.B05.C01.S01.A06` | `M01.B05` | `standard` | 4 → 4 | `9b4ce654e6d3685c48133d881e878d36f41af17cc343f3566fcd576f3ef11b03` | `709f1fc008a07011eed749801c0e43cfbe6243548e1ea570d9c7c01ec5cbbda1` |
| `M02.B01.C01.S01.A01` | `M02.B01` | `standard` | 2 → 4 | `62aa3b331d987e4eccbeceaa3e4cbc47ec8fb1c13e48058f5bd4db5f37c549b0` | `34f2d9be549d166559396dee2f0559910ea6d0f3e93b6a827e6cc1da5980d9b5` |
| `M02.B01.C01.S01.A02` | `M02.B01` | `standard` | 2 → 4 | `fc7433014eeeac3f28d6aeff144f00fed9a38d60f0a08f2a9cebf6e4a11a03b9` | `8b4bd544977e9c8cae5a23b2fb4d73dd6dfd9697a7f17f3c209a78a396bfb788` |
| `M02.B01.C01.S01.A03` | `M02.B01` | `standard` | 2 → 4 | `172324cb7d7ef7f22c0911a5825c860652bcb334d5a8e23db27670a046a4b28e` | `a41eef7ad400fdd0775b2cee8c166857356c660e1acb2453e0aa54acdf04df10` |
| `M02.B01.C01.S01.A05` | `M02.B01` | `standard` | 2 → 4 | `29676f6b141ada80b1c859009fe25f4fa7136649bd98eaa12999e1e4de9578be` | `b6c881575decc9e4e31083c22b5e4a1dd53274e055c9dc0835e93989e2b39614` |
| `M02.B01.C01.S01.A06` | `M02.B01` | `standard` | 2 → 4 | `25bb5f802bd8cc63aa5682d0c668104187a7b2d497b62f675391abec752e6a81` | `7488d6adab6a3040093ff762b7b5c8582c6ffabed6d27d7fc05f0ab3d4000a31` |
| `M02.B02.C01.S01.A03` | `M02.B02` | `standard` | 2 → 4 | `3dd901a336b081a55c17cd90cc42d7b225dc23c80f14365fffd480c73e3d2a20` | `ebe765dd844e5c3e8b8f597ddc31549a9083108521becc54cdc18eefe304fc6e` |
| `M02.B02.C01.S01.A04` | `M02.B02` | `standard` | 2 → 4 | `99a10adf3af78de22d50078b4ca1952ee3fd593219aa49abdbbb76f4679fc8cf` | `4fdb19461c8b81749b8a43d74376aface19abbe32b84078b90baaf88772cde75` |
| `M02.B02.C01.S01.A05` | `M02.B02` | `standard` | 2 → 4 | `c99496df5951bde89d7e1d3de69a1ed3c0d7a286c06a3242086e6d1ae8c61720` | `7933b3050b906dd0c605ef4c5a8798eddc702f5edd8684c410c4de35a2cadfc6` |
| `M02.B02.C01.S01.A06` | `M02.B02` | `standard` | 2 → 4 | `3a350fc7b3a0d6ad4a104eda03f3c9312eec357c5463eb8107b489b73215070d` | `99546422de765ac79bc73ddffd2de0c16c1797acbe27b585c9b7dff0051114e5` |
| `M02.B02.C01.S01.A08` | `M02.B02` | `standard` | 2 → 4 | `d076e325cb66f0d26f3190825c40f32a898e99ccda7d6aa197159b97cc0dd86b` | `0bf47484b1af9935b844989878aa0c203b2c9584053e45cda4e52387eb90a904` |
| `M02.B02.C01.S01.A10` | `M02.B02` | `standard` | 2 → 4 | `ad00055413be605b773375cb188dfea273c791ce5209174b3229c0790a094b42` | `ab59cab574a562dd6b250871cb539bfb05bcbef4d32367bafec0b526ea059321` |
| `M02.B04.C01.S01.A07` | `M02.B04` | `standard` | 3 → 4 | `a24f97c33a036721dbae04f90077089b705a11f6fd3998ea545f2e1b4d65b8cb` | `61c0aff163d6795583269bc2371fc82064a28046884ccd79ab05eda559839379` |
| `M02.B04.C01.S01.A11` | `M02.B04` | `standard` | 3 → 4 | `7402ddd9324014cf652509b93436e31a32cf3179baf9d9ceb5a3ca83c482c7cc` | `45371b878397b21ac92a1d4a6586fc308a2d8a062f3a834bd72088d47351413d` |
| `M02.B04.C01.S01.A12` | `M02.B04` | `standard` | 3 → 4 | `5d68dfd2ac5298af7654a336aac0724a311ea09bdb1bcf9cb79743923564d9f7` | `1b02fef2f7880030b790cabab45ad0158f6d00bbca1f04f2e1ddcdffca54aa84` |
| `M02.B05.C01.S01.A01` | `M02.B05` | `standard` | 2 → 4 | `3565bfaaead0343c61d11adc49a4b116e7f531f0b7d634adf1cddfe109e1c8cb` | `25fcfc71304547be0443fdfb3c850f89651a346c781b342e96fe77060ff9bd82` |
| `M02.B05.C01.S01.A02` | `M02.B05` | `standard` | 2 → 4 | `296fb265dc5bd8c4dcbb9f21b8ec5c271ebd37ee0ff7aa72436d573f98963dc5` | `cb4f5b9cf9bfdc3fc6c8e62bf6b6bd4aae235f3d9236c9c1586d8df1bf011eb0` |
| `M02.B05.C01.S01.A03` | `M02.B05` | `standard` | 2 → 4 | `b0964a608a7e518410e2bda5445b164d5a5743b79c77198085dee6ba08ea2338` | `376cfde5c45e4abbc726e4eb5d0e9d8e711268480b0f5cd01e60c573d682f9c5` |
| `M02.B05.C01.S01.A04` | `M02.B05` | `standard` | 2 → 4 | `95f23243bef16f6f8c591c1c86bcfb0c850b38b952706820993d9c37eef63134` | `b0bc286484a0a4d1f15aa7bb0e9b6af5df13fd58a31d022cf951a4321a17e43a` |
| `M02.B05.C01.S01.A05` | `M02.B05` | `standard` | 2 → 4 | `6d410457725e685d07c6d0adf2ceef4a2c7c21c1af5b2e327febadb5aa4476b8` | `c68d40232730f4336e080f7df22f854bf0d15a0144f194eb6f8474706c45011f` |
| `M02.B05.C01.S01.A06` | `M02.B05` | `standard` | 2 → 4 | `34f9c643c576467aa0160edebde057eb9619c9c400a7b44a8192e7509454c23d` | `defa3635d740f248372b842c2839add2c6a7f9037132beefc230745d0f8127ad` |
| `M02.B05.C01.S01.A07` | `M02.B05` | `standard` | 2 → 4 | `157e57d874e66e2d6e1b1c2d8624d2d5d53bbbabd5ba003a11aed7528e4c7232` | `97268d5f7b2853974059b93203026f2b5543f2ff00187d654b3008b7230a23d0` |
| `M03.B03.C01.S01.A13` | `M03.B03` | `standard` | 1 → 4 | `85f5655ebb784fa2a04b6d77f668285e81af697ac0c77d7be79980c061b5784d` | `0de5edda4491cdab2fc1952893fd51ad613035626f1cccce51fc44e9f6962d42` |
| `M03.B04.C01.S01.A05` | `M03.B04` | `standard` | 2 → 4 | `f9a67fde562d551cc6e4b4d4c2ae6c9fd895ebd04d0a8eef4cc623f3d765d3c1` | `575fb1d1d37560c83b4934f66453999c230acd8e6b34378c865ad4627c6ceada` |
| `M03.B04.C01.S01.A09` | `M03.B04` | `standard` | 2 → 4 | `a1fe16e86b6ee0bb768085ffaa11478efd4f7899cff72eb0bf44bc79777415f9` | `c747d0a6720c3edbad3338664647396b7502917d63f25527cab38001048baf8f` |
| `M03.B05.C01.S01.A04` | `M03.B05` | `standard` | 2 → 4 | `3c9bd8d863dfd185f1f1188f0c56b6b4bd0185459cc715838ea74a37ff9250d6` | `78258f2408482774ce15f8616ae466fe89938ed9b4ac1dc30f494ebff161edf2` |
| `M05.B01.C01.S01.A05` | `M05.B01` | `elevated` | 2 → 4 | `9dd733d41fe94e7dfd757491497e2f697ba966c4dea471ef0fb26c83e849938e` | `492c965396a5d22ef9a7fa8ee4e6e06f91a9911757fb4cfe7ce420d26cc7146c` |
