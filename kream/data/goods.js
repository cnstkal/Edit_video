/* 상품 자료. 한 줄 = 상품 하나: id|브랜드|영문 이름|한글 이름|분류|모델 번호|색|출시일|발매가(천 원)|시세(천 원)|거래량|표시|소재
   분류 sn 스니커즈 cl 의류 bg 가방 wl 지갑 ac 액세서리 wt 시계 jw 주얼리 cd 카드 lg 레고 fg 피규어 fd 팬덤 et 테크
   표시 f 빠른배송 p 프리미엄(수수료 2%) e 단독 L 럭셔리 n 신상. 시세·거래·모델 번호는 모두 샘플 */
window.KR=window.KR||{};KR.RAW=String.raw`
aj4|Jordan|Jordan 4 Retro OG Bred|조던 4 레트로 OG 브레드|sn|308497-060|블랙|2019-05-04|239|489|9800|fp|누벅
aj8|Jordan|Jordan 8 Retro Bugs Bunny|조던 8 레트로 벅스 버니|sn|305381-103|화이트|2023-04-05|259|238|2100|f|천연가죽
aj5|Jordan|Jordan 5 Retro Raging Bull Black|조던 5 레트로 레이징 불 블랙|sn|360968-061|블랙|2021-07-10|249|296|3300|f|누벅, 메시
aj7|Jordan|Jordan 7 Retro DMP Raptors|조던 7 레트로 DMP 랩터스|sn|304775-043|블랙|2022-06-18|279|331|1500||누벅
aj13|Jordan|Jordan 13 Retro He Got Game|조던 13 레트로 히 갓 게임|sn|414571-104|화이트|2018-08-11|239|372|2700||천연가죽
spz|Jordan|Jordan Spizike Black|조던 스피지크 블랙|sn|315371-006|블랙|2024-03-02|229|176|1300|f|누벅
fut|Jordan|Jordan Future Low Cool Grey|조던 퓨처 로우 쿨 그레이|sn|718948-004|그레이|2027-01-09|199|199|0|n|우븐 직물
dkh|Nike|Nike Dunk High Varsity Red|나이키 덩크 하이 바시티 레드|sn|DD1399-106|레드|2021-02-05|139|154|12400|f|천연가죽
dkl|Nike|Nike Dunk Low Baroque Brown|나이키 덩크 로우 바로크 브라운|sn|DH5360-200|브라운|2023-11-15|139|121|4100|f|천연가죽
dkd|Nike|Nike Dunk Low Washed Denim|나이키 덩크 로우 워시드 데님|sn|HF2874-400|블루|2026-10-22|149|168|3600|fn|데님
af1|Nike|Nike Air Force 1 Low St. Patrick's Day|나이키 에어 포스 1 로우 세인트 패트릭스 데이|sn|FD9876-300|그린|2025-03-14|149|189|5200|f|천연가죽
afb|Nike|Nike Air Force 1 Bespoke Navy Sail|나이키 에어 포스 1 비스포크 네이비 세일|sn|CT1788-400|네이비|2024-09-20|189|427|900|p|천연가죽
am90|Nike|Nike Air Max 90 Infrared|나이키 에어맥스 90 인프라레드|sn|CT1685-100|그레이|2020-11-02|169|208|8700|f|메시, 스웨이드
am9b|Nike|Nike Air Max 90 Laser Blue|나이키 에어맥스 90 레이저 블루|sn|CJ6779-104|블루|2020-08-26|169|159|3900|f|메시, 스웨이드
am1|Nike|Nike Air Max 1 Hemp Obsidian|나이키 에어맥스 1 헴프 옵시디언|sn|FN6952-200|베이지|2026-11-19|189|247|6100|fn|헴프
hua|Nike|Nike Air Huarache Triple Black|나이키 에어 허라치 트리플 블랙|sn|DD1068-002|블랙|2022-01-14|159|118|2800|f|네오프렌
ctz|Nike|Nike Cortez Black Gold|나이키 코르테즈 블랙 골드|sn|DM4044-005|블랙|2024-02-08|119|97|3100|f|나일론
fly|Nike|Nike Flyknit One Volt|나이키 플라이니트 원 볼트|sn|554887-701|그린|2026-12-31|179|179|0|n|플라이니트
rsh|Nike|Nike Roshe Run Red Velvet|나이키 로쉐 런 레드 벨벳|sn|511881-662|레드|2025-06-05|109|88|1900|f|메시
rsp|Nike|Nike Roshe Print Aloha|나이키 로쉐 프린트 알로하|sn|655206-413|멀티|2025-07-17|119|104|1200||메시
drc|Nike|Nike Air Darwin Black White|나이키 에어 다윈 블랙 화이트|sn|HJ1099-001|블랙|2026-05-30|179|143|1100||네오프렌
fr7|Nike|Nike Free 7.0 Livestrong Yellow|나이키 프리 7.0 옐로우 블랙|sn|395812-701|옐로우|2024-07-11|139|126|700||메시
tsc|Nike|Nike Air Trainer SC High Infrared|나이키 에어 트레이너 SC 하이 인프라레드|sn|302346-101|그레이|2025-09-26|189|171|1000||천연가죽
stu|Nike|Nike x Stussy Air Zoom Spiridon Orange|나이키 x 스투시 스피리돈 오렌지|sn|CQ5486-200|오렌지|2020-03-27|199|512|2400|p|메시
tnc|Nike|Nike Tennis Classic White Green|나이키 테니스 클래식 화이트 그린|sn|312495-110|화이트|2024-04-18|109|92|1700|f|천연가죽
cmp|adidas|adidas Campus 80s Green|아디다스 캠퍼스 80s 그린|sn|G50756|그린|2025-02-20|139|158|10600|f|스웨이드
sst|adidas|adidas Superstar II White Black|아디다스 슈퍼스타 II 화이트 블랙|sn|EG4958|화이트|2020-01-02|129|98|11900|f|천연가죽
zx8|adidas|adidas ZX 8000 Aqua Yellow|아디다스 ZX 8000 아쿠아 옐로우|sn|Q35454|옐로우|2026-09-12|169|192|2200|fn|메시, 스웨이드
smo|adidas|adidas Samoa Navy White|아디다스 사모아 네이비 화이트|sn|G22597|네이비|2025-04-03|109|113|4700|f|천연가죽
sr1|adidas|adidas SR1 Classic Sand|아디다스 SR1 클래식 샌드|sn|B25788|베이지|2026-08-21|149|134|900||메시
mrt|adidas|adidas Marathon 10 Red Blue|아디다스 마라톤 10 레드 블루|sn|G43314|블루|2027-01-15|159|159|0|n|메시
n12|New Balance|New Balance 1225 Silver Blue|뉴발란스 1225 실버 블루|sn|WR1225SB|실버|2026-10-02|219|274|9100|fn|메시, 인조가죽
n10|New Balance|New Balance 1080v2 Mint|뉴발란스 1080 v2 민트|sn|W1080GT2|민트|2025-08-14|199|163|2500|f|메시
n57|New Balance|New Balance 574 Classic Mauve|뉴발란스 574 클래식 모브|sn|WL574MV|퍼플|2025-03-06|119|109|5800|f|스웨이드
gnb|ASICS|ASICS GEL-Nimbus 15 Black Orange|아식스 젤 님버스 15 블랙 오렌지|sn|T3B0N-9030|블랙|2026-11-06|199|263|8300|fn|메시
gtr|ASICS|ASICS GEL-Trail Lahar Orange Blue|아식스 젤 트레일 라하르 오렌지 블루|sn|1203A-801|오렌지|2025-10-10|189|207|3400|f|메시
ont|Onitsuka Tiger|Onitsuka Tiger Mexico 66 White Black|오니츠카 타이거 멕시코 66 화이트 블랙|sn|DL408-0190|화이트|2023-02-01|150|187|13200|f|천연가죽
pcl|Puma|Puma Clyde Leather Red|푸마 클라이드 레더 레드|sn|352773-05|레드|2025-05-22|119|102|2300|f|천연가죽
pmd|Puma|Puma Suede Mid Violet Orange|푸마 스웨이드 미드 바이올렛 오렌지|sn|356850-02|퍼플|2027-01-06|129|129|0|n|스웨이드
pez|Puma|Puma Easy Rider 78 Blue Gold|푸마 이지 라이더 78 블루 골드|sn|341059-14|블루|2026-07-03|139|148|2600|f|나일론
rpm|Reebok|Reebok Pump Omni Zone II White Navy|리복 펌프 옴니존 2 화이트 네이비|sn|V44781|화이트|2025-11-28|199|221|1400||천연가죽
slm|Salomon|Salomon XA Pro 3D Khaki|살로몬 XA 프로 3D 카키|sn|L41617400|카키|2026-09-04|198|231|7600|f|메시, 고무
tmb|Timberland|Timberland Euro Sprint Black|팀버랜드 유로 스프린트 블랙|sn|A1QHN|블랙|2025-10-17|209|167|1600|f|스웨이드
cvh|Converse|Converse Chuck Taylor All Star High Charcoal|컨버스 척테일러 올스타 하이 차콜|sn|M9160C|차콜|2021-03-01|75|68|9400|f|캔버스
cvl|Converse|Converse All Star Leather High Black|컨버스 올스타 레더 하이 블랙|sn|132170C|블랙|2024-10-11|99|94|2900|f|천연가죽
cvt|Converse|Converse Chuck Taylor High Blackwatch|컨버스 척테일러 하이 블랙워치|sn|1T866|네이비|2027-01-20|89|89|0|ne|울, 캔버스
cvn|Converse|Converse Chuck 70 High Neon Lace|컨버스 척 70 하이 네온 레이스|sn|162050C|블랙|2026-12-04|95|117|4400|fn|캔버스
vna|Vans|Vans Authentic Checkerboard Yellow|반스 어센틱 체커보드 옐로우|sn|VN0EE3W00|옐로우|2025-06-20|79|83|5100|f|캔버스
vne|Vans|Vans Era Washed Black|반스 에라 워시드 블랙|sn|VN0EWZBLK|블랙|2024-05-16|75|64|4300|f|캔버스
ugn|UGG|UGG Bailey Bow II Boot Black|어그 베일리 보우 II 부츠 블랙|sn|1016225-BLK|블랙|2024-09-01|289|224|6700|f|양가죽
ugs|UGG|UGG Evera Sneaker Chestnut|어그 에버라 스니커 체스트넛|sn|3235-CHE|브라운|2025-09-09|179|139|900||스웨이드
spg|Superga|Superga 2750 Cotu Classic White|수페르가 2750 코투 클래식 화이트|sn|S000010-901|화이트|2023-03-01|89|59|3700|f|캔버스
sph|Supreme|Supreme Box Logo Hooded Sweatshirt Slate|슈프림 박스 로고 후드 스웨트셔츠 슬레이트|cl|SUP-FW26-BLH|블루|2026-12-03|259|618|7200|fnp|코튼
spt|Supreme|Supreme Box Logo Tee Light Grey|슈프림 박스 로고 티셔츠 라이트 그레이|cl|SUP-SS26-BLT|그레이|2026-04-23|79|213|4900|f|코튼
stk|Supreme|Supreme Portrait Sticker Pack|슈프림 포트레이트 스티커 팩|ac|SUP-STK-01|레드|2025-08-28|9|24|2200|f|비닐
m65|Stussy|Stussy M-65 Field Jacket Olive|스투시 M-65 필드 재킷 올리브|cl|115664-OLV|카키|2026-10-29|389|442|3800|fnp|코튼 나일론
pls|Polo Ralph Lauren|Polo Sport Hoodie Red|폴로 스포츠 후드 레드|cl|710-SPORT-RED|레드|2025-11-13|229|196|2600|f|코튼 플리스
plb|Polo Ralph Lauren|Polo Sport Color Block Shorts|폴로 스포츠 컬러 블록 쇼츠|cl|710-SHORT-BG|블루|2026-05-14|159|124|800||나일론
mkh|Michael Kors|Michael Kors Zip Hoodie Navy|마이클 코어스 집업 후드 네이비|cl|CB95HP0|네이비|2025-10-02|248|129|600|L|코튼
dck|Dickies|Dickies Zip Hoodie Heather Grey|디키즈 집업 후드 헤더 그레이|cl|TW391-HG|그레이|2025-09-18|89|61|2100|f|코튼 플리스
tnf|The North Face|The North Face HyVent Down Parka Black|노스페이스 하이벤트 다운 파카 블랙|cl|NF0A3-JK3|블랙|2026-11-12|459|517|8800|fnp|나일론, 구스다운
arc|Arc'teryx|Arc'teryx Alpha SV Jacket Dynasty|아크테릭스 알파 SV 재킷 다이너스티|cl|X000007477|레드|2026-09-25|1180|1249|4500|fpL|고어텍스 프로
adt|adidas|adidas Graphic Track Top Black|아디다스 그래픽 트랙탑 블랙|cl|H31228|블랙|2025-03-20|109|87|1500|f|폴리에스터
npk|maharishi|maharishi Embroidered Snopants Olive|마하리시 자수 스노팬츠 올리브|cl|4116-OLV|카키|2026-08-07|489|536|1900|fp|코튼
wsh|Washington Nationals|Nationals Road Authentic Jersey|내셔널스 로드 어센틱 저지|cl|MLB-WSH-12|그레이|2025-04-10|189|143|500||폴리에스터
bnf|The North Face|The North Face Fleece Beanie Black|노스페이스 플리스 비니 블랙|ac|NF0A3-BNY|블랙|2026-10-15|45|49|4200|fn|플리스
vcp|Vans|Vans Box Logo Snapback Black|반스 박스 로고 스냅백 블랙|ac|VN0A-SNP|블랙|2025-07-04|49|42|1300|f|아크릴
mkt|Michael Kors|Michael Kors Jet Set Travel Tote Luggage|마이클 코어스 제트 세트 트래블 토트 러기지|bg|30T5GTVT2L|브라운|2025-02-06|398|219|3500|fL|사피아노 가죽
mkm|Michael Kors|Michael Kors Hamilton Satchel Luggage|마이클 코어스 해밀턴 사첼 러기지|bg|30S2GHMS3L|브라운|2024-08-22|498|277|1800|L|사피아노 가죽
chs|Coach|Coach Signature Tote Khaki Plum|코치 시그니처 토트 카키 플럼|bg|F17434|퍼플|2025-05-08|450|249|2700|fL|자카드, 가죽
cht|Coach|Coach Madison Buckle Satchel Teal|코치 매디슨 버클 사첼 틸|bg|F13937|그린|2026-03-19|690|438|1100|fL|천연가죽
fjb|Fjallraven|Fjallraven Kanken Travel Pack Khaki|피엘라벤 칸켄 트래블 팩 카키|bg|F27069|카키|2025-06-12|219|177|2000|f|G-1000
lcp|Longchamp|Longchamp Mini Shoulder Ivory|롱샴 미니 숄더 아이보리|bg|L1332-037|화이트|2026-09-17|640|498|1600|L|소가죽
bvw|Bottega Veneta|Bottega Veneta Intrecciato Bifold Wallet|보테가 베네타 인트레치아토 반지갑|wl|113993-V4651|브라운|2025-01-16|790|612|5400|fpL|소가죽
mkw|Michael Kors|Michael Kors Jet Set Continental Wallet|마이클 코어스 제트 세트 컨티넨탈 월릿|wl|32S3GTVE3L|브라운|2024-11-07|228|118|1900|fL|사피아노 가죽
atl|Nike SB|Nike SB Atlas Card Holder Burgundy|나이키 SB 아틀라스 카드 홀더 버건디|wl|SB-ATLAS-01|버건디|2026-06-25|69|142|800||소가죽
chx|Chrome Hearts|Chrome Hearts Small CH Cross Pendant|크롬하츠 스몰 CH 크로스 펜던트|jw|CH-CRS-SM|실버|2020-01-01|890|1284|8600|fpL|925 실버
chr|Chrome Hearts|Chrome Hearts Cemetery Ring|크롬하츠 세메터리 링|jw|CH-CMT-RG|실버|2020-01-01|980|1346|5900|pL|925 실버
kjp|Kiel James Patrick|Kiel James Patrick Anchor Rope Bracelet|키엘 제임스 패트릭 앵커 로프 브레이슬릿|jw|KJP-ANCHOR|화이트|2025-05-29|59|47|1000|f|로프, 황동
prl|Vintage Atelier|Pearl Double Strand Brooch Necklace|펄 더블 스트랜드 브로치 네크리스|jw|VA-PRL-02|화이트|2026-02-12|129|138|900|fe|담수 진주
gsk|Casio|Casio G-Shock DW-5600 White|카시오 지샥 DW-5600 화이트|wt|DW-5600FS-7|화이트|2024-04-25|159|204|6500|f|우레탄
gxr|Casio|Casio G-Shock GLX-5600 Red|카시오 지샥 GLX-5600 레드|wt|GLX-5600-4|레드|2025-07-24|169|148|2400|f|우레탄
ccl|Casio|Casio CA-53W Calculator Watch|카시오 CA-53W 계산기 워치|wt|CA-53W-1|블랙|2023-01-05|49|38|7300|f|레진
bbg|Casio|Casio Baby-G Puppy's Love|카시오 베이비지 퍼피스 러브|wt|BG-169|핑크|2025-02-13|149|166|1500||우레탄
ssm|Seiko|Seiko Prospex Titanium Samurai Black|세이코 프로스펙스 티타늄 사무라이 블랙|wt|SBDA001|블랙|2024-12-12|690|842|1700|pL|티타늄
sk8|Seiko|Seiko Chronograph Toyota 86|세이코 크로노그래프 토요타 86|wt|SBTR-86|골드|2025-08-06|420|391|400||스테인리스
pk1|Pokemon|Pokemon Card Game Infinity Zone Box|포켓몬 카드 게임 인피니티 존 박스|cd|PKM-KR-IZ|블루|2026-11-27|45|79|15800|fn|30팩
pk2|Pokemon|Pokemon Card Game High Class Pack Shiny Collection|포켓몬 카드 게임 하이클래스팩 샤이니 콜렉션|cd|PKM-KR-SC|레드|2026-12-11|55|134|18200|fn|10팩
pk3|Pokemon|Pokemon Card Game Midnight Edge Box|포켓몬 카드 게임 미드나이트 엣지 박스|cd|PKM-KR-ME|퍼플|2027-01-22|45|45|0|n|30팩
pks|Pokemon|Pokemon Card Electric SAR (Graded 10)|포켓몬 카드 전기 타입 SAR (10등급)|cd|PKM-SAR-220|옐로우|2026-06-05|0|486|3200|p|등급 케이스
pkc|Pokemon|Pokemon Card Water SR|포켓몬 카드 물 타입 SR|cd|PKM-SR-180|블루|2026-07-10|0|63|4600|f|카드
mtg|Magic: The Gathering|MTG Tezzeret the Seeker|매직 더 개더링 추적자 테제렛|cd|MTG-MMA-65|블루|2024-06-07|0|41|900||카드
bbc|Bowman|Bowman Chrome Kevin Chapman Autograph|보우먼 크롬 케빈 채프먼 사인 카드|cd|BC-AUTO-KC|멀티|2025-04-24|0|56|300||카드
lgc|LEGO|LEGO Creator Expert Palace Cinema 10232|레고 크리에이터 익스퍼트 팰리스 시네마 10232|lg|10232|옐로우|2023-03-01|229|389|2800|p|2,194피스
lgr|LEGO|LEGO Architecture Robie House 21010|레고 아키텍처 로비 하우스 21010|lg|21010|레드|2022-09-01|259|467|1200|p|2,276피스
lgb|LEGO|LEGO Creator Bike Shop & Cafe 31026|레고 크리에이터 자전거 가게와 카페 31026|lg|31026|멀티|2024-01-01|129|176|1900|f|1,023피스
lgm|LEGO|LEGO Creator Expert MINI Cooper 10242|레고 크리에이터 익스퍼트 미니 쿠퍼 10242|lg|10242|그린|2026-10-01|139|193|4100|fn|1,077피스
lgt|LEGO|LEGO Technic 4x4 Crawler 9398|레고 테크닉 4x4 크롤러 9398|lg|9398|블랙|2024-08-01|279|342|1400||1,327피스
lgd|LEGO|LEGO Star Wars R2-D2 10225|레고 스타워즈 R2-D2 10225|lg|10225|화이트|2025-05-04|249|318|5300|f|2,127피스
lgp|LEGO|LEGO City Police Boat|레고 시티 경찰 보트|lg|4010|블랙|2025-01-10|59|52|1100|f|180피스
lge|LEGO|LEGO Dimensions Emmet Fun Pack 71212|레고 디멘션즈 에밋 펀 팩 71212|lg|71212|멀티|2024-10-04|29|38|700||55피스
kws|KAWS|KAWS Companion Flayed Black|카우스 컴패니언 플레이드 블랙|fg|KAWS-CMP-FB|블랙|2024-05-10|320|782|3900|pL|비닐
gex|Bandai|Bandai PG 1/60 Gundam Exia|반다이 PG 1/60 건담 엑시아|fg|PG-EXIA|블루|2025-12-05|289|327|4800|f|플라스틱
gar|Bandai|Bandai MG 1/100 Arios Gundam|반다이 MG 1/100 아리오스 건담|fg|MG-ARIOS|오렌지|2025-03-28|69|81|1600|f|플라스틱
gas|Bandai|Bandai MG 1/100 Astray Blue Frame|반다이 MG 1/100 아스트레이 블루 프레임|fg|MG-ASTRAY-B|블루|2026-10-30|89|112|3700|fn|플라스틱
gch|Bandai|Bandai 1/100 Gundam Cherudim|반다이 1/100 케루딤 건담|fg|NG-CHERUDIM|그린|2025-07-31|55|49|800||플라스틱
ggs|Bandai|Bandai HG Gundam G-Self|반다이 HG 건담 G-셀프|fg|HG-GSELF|화이트|2027-01-08|32|32|0|n|플라스틱
nmk|Good Smile|Nendoroid Hatsune Miku Cheerful Ver.|넨도로이드 하츠네 미쿠 치어풀 버전|fg|NEN-MIKU-CH|민트|2026-08-28|69|143|6900|f|PVC
nnk|Good Smile|Nendoroid Super Sonico|넨도로이드 슈퍼 소니코|fg|NEN-SONICO|핑크|2025-10-24|62|78|2100|f|PVC
nrl|Good Smile|Nendoroid Kagamine Rin & Len Cheerful Ver.|넨도로이드 카가미네 린·렌 치어풀 버전|fg|NEN-RINLEN|옐로우|2026-12-18|119|164|3300|fn|PVC
lm1|LUMINE|LUMINE Official Light Stick Ver.2|루미네 공식 응원봉 Ver.2|fd|LUMI-LS-02|블루|2026-09-30|49|86|14100|fn|ABS
nv1|NOVA8|NOVA8 Official Light Stick|노바에잇 공식 응원봉|fd|NOVA-LS-01|핑크|2026-03-12|45|72|9700|f|ABS
lm2|LUMINE|LUMINE 3rd Mini Album Blue Hour|루미네 미니 3집 블루 아워|fd|LUMI-AL-03|네이비|2026-12-07|19|34|11200|fn|종이, CD
nv2|NOVA8|NOVA8 1st Full Album Eight|노바에잇 정규 1집 에잇|fd|NOVA-AL-01|핑크|2026-12-30|22|22|0|ne|종이, CD
lm3|LUMINE|LUMINE Blue Hour Photocard Set|루미네 블루 아워 포토카드 세트|fd|LUMI-PC-03|멀티|2026-12-07|15|58|8200|fn|종이
ctx|Contax|Contax T2 Champagne Gold|콘탁스 T2 샴페인 골드|et|CONTAX-T2|골드|2020-01-01|1290|1187|2600|pL|티타늄
pol|Polaroid|Polaroid Supercolor 635 CL|폴라로이드 슈퍼컬러 635 CL|et|PLR-635|블랙|2022-05-20|189|156|1800|f|ABS
plr|Polaroid|Polaroid 636 Closeup Blue|폴라로이드 636 클로즈업 블루|et|PLR-636-BL|블루|2025-06-30|179|164|1300|fe|ABS
`;
/* 중고 명품(KREAM USED). 한 점씩만 있음: id|브랜드|이름|분류|등급|가격(천 원)|새 상품 값(천 원)|구성품|사용 흔적|판매자|색|연식 */
KR.URAW=String.raw`
u_sub|Rolex|서브마리너 데이트 1680|wt|A|17900|0|시계, 보증서 없음|베젤 색 바랜 흔적, 브레이슬릿 미세 스크래치|시간상점|블랙|1978
u_day|Rolex|코스모그래프 데이토나 6263|wt|A|89000|0|시계, 박스|러그 폴리싱 이력, 다이얼 상태 좋음|시간상점|실버|1981
u_dj|Rolex|데이저스트 콤비 다이아 베젤|wt|S|11800|14200|시계, 박스, 보증서|눈에 띄는 흔적 없음|워치룸|골드|2021
u_lady|Rolex|레이디 데이저스트 콤비|wt|A|6900|0|시계, 박스|버클 안쪽 스크래치|워치룸|골드|2009
u_exp|Rolex|익스플로러 I|wt|A|9700|10880|시계, 박스, 보증서|케이스 옆면 미세 스크래치|시간상점|블랙|2017
u_san|Cartier|산토스 갈베 콤비|wt|A|6400|0|시계, 박스|베젤 생활 스크래치|ivory_lab|골드|2006
u_omg|Omega|씨마스터 플래닛 오션 크로노 오렌지|wt|S|6200|9100|시계, 박스, 보증서|눈에 띄는 흔적 없음|워치룸|오렌지|2020
u_oms|Omega|스피드마스터 X-33|wt|B|4300|0|시계|크라운 까짐, 케이스 스크래치|field.notes|실버|2003
u_tud|Tudor|패스트라이더 42000|wt|A|3400|0|시계, 박스|브레이슬릿 미세 스크래치|시간상점|실버|2014
u_pen|Cartier|다이아몬드 리본 펜던트|jw|S|12600|0|펜던트, 케이스|눈에 띄는 흔적 없음|ivory_lab|실버|1990
u_brk|Hermes|버킨 30 토고 핑크|bg|A|27500|0|가방, 자물쇠, 열쇠|모서리 약한 색 바램|maison_oh|핑크|2012
u_spd|Louis Vuitton|스피디 반둘리에르 25 다미에|bg|S|2150|2670|가방, 스트랩, 더스트백|눈에 띄는 흔적 없음|maison_oh|브라운|2022
u_box|Louis Vuitton|스피디 큐브 인퓌니 카멜|bg|A|3280|0|가방, 자물쇠|바닥 가죽 눌림|closet.jh|브라운|2015
u_met|Louis Vuitton|메탈릭 클러치 백 골드|bg|B|1870|0|가방|금속 장식 까짐, 안감 얼룩|closet.jh|골드|2005
u_chn|Chanel|체인 숄더 토트 그레이|bg|A|3950|0|가방, 더스트백, 보증 카드|체인 안쪽 가죽 해짐|maison_oh|그레이|2011
u_flt|Chanel|투톤 발레리나 플랫|cl|A|690|1430|신발, 박스|밑창 사용감|closet.jh|베이지|2019
u_clg|Chanel|스터드 클로그|cl|B|540|0|신발|굽 옆면 찍힘 2곳|closet.jh|블랙|2010
u_dio|Dior|실버 보스턴 백|bg|B|1190|0|가방|표면 주름, 손잡이 변색|ivory_lab|실버|2004
u_cch|Coach|시그니처 스트라이프 클러치|wl|A|98|0|지갑|모서리 사용감|field.notes|베이지|2013
u_cdn|Coach|데님 패치워크 호보|bg|B|146|0|가방|밑면 물 빠짐|field.notes|블루|2008
u_lvc|Lewis Leathers|No.43 유로파 레드 레더 재킷|cl|A|1480|0|재킷|팔꿈치 자연스러운 주름|field.notes|레드|1978
u_neo|Vintage|스파이크 스테이션 네크리스|jw|S|230|0|목걸이|눈에 띄는 흔적 없음|ivory_lab|실버|2016
u_owl|Vintage|실버 올빼미 롱 네크리스|jw|A|78|0|목걸이|체인 변색 약간|field.notes|실버|2012
`;
