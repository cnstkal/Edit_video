/* 별풍선 자료. 실제 결제 없음: 처음부터 연습용으로 채워 둔 개수를 씀 */
AF.PK=[10,30,50,100,300,500,1000,3000];
AF.BM=['방송 잘 보고 있어요!','오늘도 화이팅','노래 한 곡 부탁해요','늘 응원합니다','생일 축하해요'];
/* BJ마다 처음 순위: 이름과 개수를 번호로 정해 늘 같은 값이 나오게 함 */
AF.rank0=id=>{let h=7;for(const c of id)h=(h*31+c.charCodeAt(0))%9973;return Array.from({length:10},(_,i)=>{const u=AF.US[(h+i*7)%AF.US.length];return{u:u.id,n:u.n,c:Math.round((11-i)*(11-i)*(40+h%60)+h%37)}})};
