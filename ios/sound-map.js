/* 어떤 모션의 몇 초에 어떤 소리가 나는지. 시각은 모션 안의 시각(1배속 기준).
   [소리, 시작, 끝] 끝이 있으면 그때까지 되풀이해 울리고 멈춤(E=모션 끝까지). o(k)는 모양·동작에서 고른 값, m은 그림 코드가 K.at 으로 알려 준 시각 */
(function(){
var E=1e9,R='iphone-reflection',N='iphone-text-ding',G='iphone-message',KT='kakaotalk',V='voicetalk',P='apple-pay',C='iphone-charge',M={};
function put(ids,f){ids.split(' ').forEach(function(i){M[i]=f})}
function at(s){var a=[].slice.call(arguments,1);return a.map(function(t){return[s,t]})}
/* 카카오톡 */
put('ka-push-banner ka-chats-badge',function(o){return at(KT,.45)});put('ka-push-lock',at(KT,.45,1.6));put('ka-push-open',at(KT,.4));
put('ka-push-reply',function(o,m){return[[KT,.3],['kakao-send',m.send||4]]});put('ka-app-badge',at(KT,.5,1.1,1.6));put('ka-chats-new-message',at(KT,.9));
put('ka-push-call',[[V,.4,2.1],['call-connect',2.1]]);put('ka-voice-answer',function(o){return[[V,0,2],[o('an')==='x'?'hang-up':'call-connect',2]]});
put('ka-call-start',[[V,1.5,3.3],['call-connect',3.3]]);put('ka-face-connect',[[V,0,1.8],['call-connect',1.8]]);put('ka-call-end',function(o){return o('ce')==='m'?[[V,0,1]]:at('hang-up',1)});
put('ka-room-receive',at('kakao-receive',.8));put('ka-room-new-arrive',at('kakao-receive',.7));put('ka-room-burst',function(o){return at(o('bd')==='m'?'kakao-send':'kakao-receive',.6,1.4,2.2)});
put('ka-room-send',function(o,m){return at('kakao-send',m.send||3)});put('ka-emo-send',at('kakao-send',2.2));put('ka-photo-pick',function(o){return at('kakao-send',o('pc')==='1'?2.5:3)});put('ka-gift-send',at('kakao-send',1.55));put('ka-voice-message',at('kakao-send',3.45));put('ka-msg-capture',at('iphone-screenshot',3.1));
/* 사운드클라우드 */
put('pi-asset-push',at('iphone-text-ding',.2));put('pi-me-push',at('iphone-text-ding',.4));put('pi-pin-like pi-pin-follow pi-asset-quick',at('pop',.62));put('pi-pin-save',at('pop',2.500));put('pi-pin-quick',at('pop',2.450));put('sc-up-push',at('iphone-text-ding',.4));put('sc-asset-push',at('iphone-text-ding',.2));put('sc-comment-react sc-player-like sc-feed-like sc-comment-like',at('pop',.62));put('sc-up-progress',at('pop',2.500));
/* 챗GPT */
put('cg-chat-send',at('imessage-send',.7));put('cg-set-done',at('iphone-text-ding',.5));put('cg-asset-push',at('iphone-text-ding',.25));put('cg-start-pin cg-chat-react cg-chat-copy-code',at('pop',.72));
/* 전화·FaceTime */
put('incoming-call-lockscreen incoming-call-unlocked',[[R,.5,E]]);put('incoming-call-fullscreen incoming-call-appear incoming-call-ringing incoming-call-hold incoming-call-caller-name incoming-call-photo incoming-call-no-photo incoming-call-unknown incoming-call-unsaved incoming-call-spam',[[R,0,E]]);
put('incoming-call-banner',[[R,.2,3.3]]);put('incoming-call-dismiss',[[R,0,.45]]);put('incoming-call-answer-button notification-answer-call',[[R,0,.95],['call-connect',.95]]);put('incoming-call-answer',[[R,0,.9],['call-connect',1.8]]);put('incoming-call-connect',[[R,0,1.05],['call-connect',1.2]]);
put('incoming-call-decline-button incoming-call-decline decline-fullscreen-to-home decline-fullscreen-to-app decline-banner-button decline-banner-only',[[R,0,1]]);put('decline-banner-swipe-up decline-banner-swipe-up-only',[[R,0,1.15]]);put('decline-side-button-lockscreen decline-side-button-banner',[[R,0,1.3]]);put('silence-side-button-lockscreen silence-side-button-banner decline-vs-silence',[[R,0,1.5]]);put('decline-ring-stop',[[R,0,1.35]]);
put('incoming-call-silence-side incoming-call-silence-volume',[[R,0,1.85]]);put('incoming-call-to-missed',[[R,0,1.2],[N,1.9]]);
put('call-end-button call-return-to-app facetime-end',at('hang-up',.9));put('call-ended',at('call-end',.8));put('call-keypad-input',function(o,m){return at.apply(0,['keypad-one'].concat(m.keys||[.55]))});
put('facetime-incoming',[['facetime-ring',.05,E]]);put('facetime-outgoing',[['ringback',.1,E]]);put('facetime-connecting',[['ringback',0,E]]);put('facetime-connected',at('facetime-join',.7));
put('facetime-missed notification-missed-call notification-voicemail notification-image notification-banner',at(N,.12));put('lockscreen-missed-call notification-lockscreen',at(N,.6));put('notification-missed-calls',at(N,0,1.3,2.9));put('notification-banner-multiple',at(N,.1,2.2,4.3));put('notification-banner-replace',at(N,1.2));put('notification-stack notification-mixed-apps',at(N,.8,2.1));put('notification-group-update',at(N,1));put('notification-reply-send',at('imessage-send',.9));
/* 다이내믹 아일랜드 */
put('dynamic-island-incoming-call',[[R,.25,4.25]]);put('dynamic-island-outgoing-call',[['ringback',.3,4.2]]);put('dynamic-island-call-connect',[[R,0,.8],['call-connect',.95]]);put('dynamic-island-call-end',at('call-end',.6));put('dynamic-island-facetime-audio dynamic-island-facetime-video',at('facetime-join',.3));put('dynamic-island-call-interrupt',[[R,.8,3.6]]);
put('dynamic-island-timer-end',[['iphone-radial',1.2,3.85]]);put('dynamic-island-airdrop-complete',at('airdrop',1));put('dynamic-island-apple-pay',at(P,1.9));put('dynamic-island-screen-recording-end',at('record-stop',1.35));
/* 메시지 */
put('message_send_blue effect_slam effect_loud effect_gentle',at('imessage-send',0));put('message_receive_gray',at(G,0));put('message_group_blue',at('imessage-send',0,.75,1.5));put('message_group_gray',at(G,0,.75,1.5));put('message_notification',at(G,.05));put('inline_reply',at('imessage-send',2.9));put('photo_attach',at('imessage-send',3.05));
put('tapback_heart tapback_thumbs_up tapback_thumbs_down tapback_haha tapback_exclamation tapback_question',at('imessage-tapback',.2));put('tapback_change',at('imessage-tapback',2.1));
/* 잠금·Face ID·결제 */
put('lockscreen_sleep',at('iphone-lock',.5));put('lockscreen_always_on',at('iphone-lock',.7));put('faceid_unlock',at('unlock',.6));put('faceid_unlock_success',at('unlock',.9));put('transition_lock_to_home',at('unlock',.85));
put('safari_applepay inapp_purchase appstore_purchase',at(P,3.55));put('applepay_faceid_auth',at(P,1.5));put('faceid_applepay_success',at(P,.4));put('applepay_auth_failed',at('error',.5));
put('lockscreen_notification_appear',at(N,.1));put('lockscreen_notification_stack',at(N,.1,1.2,2.3));
/* 충전·AirPods·AirDrop */
put('charger-connect',at(C,1.25));put('battery-charging charging-lock-text',at(C,.7));put('magsafe-charging',at(C,.3));put('magsafe-connect',at(C,.9));put('airpods-charging',at(C,.8));put('airpods-low-battery battery-low-island',at('battery-low',.3));put('airpods-low-battery-popup battery-low-popup',at('battery-low',.15));
put('airdrop-receive',at('airdrop',.2));put('airdrop-accept-progress',at('airdrop',4.3));put('airdrop-complete',at('airdrop',.9));put('safari-share-airdrop',at('airdrop',2.6));put('safari-share-message',at('imessage-send',2.1));
/* 카메라·화면 */
put('camera-shutter camera-flash',at('shutter',.4));put('camera-capture',at('shutter',.75));put('camera-switch-while-shooting',at('shutter',.65,1.95));put('camera-video-record',at('record-start',.8));put('camera-video-stop',at('record-stop',.85));put('notes-camera-insert',at('shutter',2.4));put('control-screen-recording-start',at('record-start',4.05));
put('screenshot-preview',function(o,m){return at.apply(0,['iphone-screenshot'].concat(m.shots||[.8]))});put('emergency-alert',[['emergency-alert',.1,E]]);put('keyboard-keypress',at('key-letter',.8));
/* 다른 앱 */
put('calendar-notification yt_noti_banner',at(N,.5));put('calendar-notification-banner',at(N,.2));
put('x-push-banner',at('x-alert',.5));put('x-push-lock',at('x-alert',.5,1.6));put('x-push-open',at('x-alert',.4));put('x-push-hold',at('x-alert',.3));put('x-asset-notification',at('x-alert',.2));put('x-badge-count',at('x-alert',.6,1.2,1.7,2.1));
put('x-like',function(o){return o('dir')==='x'?[]:at('like',1)});put('x-asset-heart',at('like',.6));put('ig-post-like',function(o){return o('lk')==='x'?[]:at('like',.9)});put('ig-reel-like',at('like',.9));put('ig-story-like',at('like',.8));put('ig-asset-heart',at('like',.5));
put('ig-push-banner',at('instagram-dm',.5));put('ig-dm-receive',at('instagram-dm',2));put('ig-dm-send',function(o,m){return at('instagram-send',m.send||2.5)});put('ig-dm-call',[['facetime-ring',1,2.7],['call-connect',2.7]]);
/* 네이버 */
put('nv-push',at(N,.45));put('nv-asset-push',at(N,.2));put('nv-noti-new',at(N,.85));
put('nv-pay-result',function(o){return at(o('m')==='x'?'error':P,.35)});put('nv-order-done nv-asset-done',at(P,.35));put('nv-pay-faceid',at('face-ok',1.6));
put('nv-pay-password',function(o){var a=at('key-letter',1.1,1.34,1.58,1.82,2.06,2.3);return o('m')==='x'?a.concat([['error',2.65]]):a});
put('nv-lens-shot',at('shutter',.7));put('nv-voice',at('mic-on',.7));put('nv-clip-like',function(){return at('like',.7)});put('nv-asset-cliplike',at('like',.2));
/* 비리얼 */
put('br-time-push',at(N,.45));put('br-push',at(N,.45));put('br-push-hold',at(N,.1));put('br-asset-push',at(N,.2));put('br-shoot',at('shutter',.9,2.15));put('br-whole',at('shutter',.8,2.05));put('br-shutter',at('shutter',.8));put('br-rm-make',at('shutter',2));put('br-rm-instant',at('shutter',1.9));put('br-asset-shutter',at('shutter',1.2));
/* 페이스북 */
put('fb-noti-push',at(N,.45));put('fb-noti-new',at(N,.85));put('fb-asset-push',at(N,.25));put('fb-profile-friend',at(N,2.5));put('fb-msg-receive',at(N,1.7));
/* 틴더 */
put('td-push-show',at(N,.45));put('td-asset-push',at(N,.25));put('td-list-new-msg td-list-new-match',at(N,.85));put('td-chat-receive',at(N,1.7));put('td-sub-pay',at(P,2.65));
/* 버블 */
put('bu-etc-push',at(N,.45));put('bu-etc-tap',at(N,.35));put('bu-chat-new',at(N,.95));put('bu-chat-bubble',function(o){return at(o('m')==='me'?'imessage-send':'imessage-receive',.6)});put('bu-chat-burst',function(){return[.6,1.5,2.3,3.1].reduce(function(a,b){return a.concat(at('imessage-receive',b))},[])});put('bu-chat-send',function(o,m){return at('imessage-send',m.send||3)});put('bu-chat-name',function(){return at('imessage-receive',.6).concat(at('imessage-receive',1.4))});put('bu-ticket-done',at('success',.4));put('bu-day-anniversary',at('success',.7));
/* 프롬 */
put('fr-alert-push',at(N,.45));put('fr-alert-tap',at(N,.35));put('fr-chat-new',at(N,.95));put('fr-chat-bubble',function(o){return at(o('m')==='me'?'imessage-send':'imessage-receive',.6)});put('fr-chat-burst',function(){return[.6,1.5,2.3,3.1].reduce(function(a,b){return a.concat(at('imessage-receive',b))},[])});put('fr-chat-send',function(o,m){return at('imessage-send',m.send||3)});put('fr-ticket-done',at('success',.4));put('fr-profile-join',at('success',1));
/* 틱톡 */
put('tt-post-push',at(N,.45));put('tt-inbox-new',at(N,.95));put('tt-inbox-receive',at(N,1.7));put('tt-inbox-send',function(o,m){return at('imessage-send',m.send||3)});put('tt-act-like',function(o){return o('dir')==='x'?[]:at('like',.8)});put('tt-act-double',at('like',.9));put('tt-asset-heart',at('like',.5));put('tt-post-done',at('success',.75));
/* 버디버디 */
var BN='buddy-note',BM='buddy-msg',BS='buddy-send',BE='buddy-err';
put('bd-login-go',at('buddy-login',2.6));put('bd-login-fail',at(BE,1.4));put('bd-main-online',function(o){return at(o('oo')?'buddy-out':'buddy-in',1.1)});put('bd-friend-toast',function(o){return at(o('oo')?'buddy-out':'buddy-in',.25)});put('bd-main-newnote',at(BN,.8,1.5,2));
put('bd-talk-chat',at(BM,.5,2.5,4.5).concat(at(BS,1.5,3.5,5.5)));put('bd-talk-send',at(BS,3.1));put('bd-talk-receive',at(BM,.9));put('bd-talk-emoticon',at(BS,4));put('bd-talk-photo',function(o){return at(o('ps')?BM:BS,1.4)});put('bd-talk-group',at(BM,2,2.9).concat(at('buddy-in',1.2),at(BS,3.8)));
put('bd-note-in',at(BN,.3));put('bd-note-write',at(BS,3.9));put('bd-ani-in',at(BN,.2).concat(at('buddy-party',.9)));put('bd-box',at(BN,1));put('bd-friend-add',at(BE,2.75));put('bd-friend-ask bd-friend-block bd-msgbox',at(BE,.3));put('bd-file',at('buddy-in',3.4));put('bd-sms',at(BS,3.6));
put('bd-call-ring',[['buddy-ring',.3,2.85]]);put('bd-call-voice',[['buddy-ring',0,1.9]]);put('bd-call-video',[['buddy-ring',0,1.45]]);put('bd-hompy-guest',at(BS,3.4));put('bd-chat-room',at(BM,1.25,2.1,3.8,5.5).concat(at('buddy-in',2.95),at(BS,4.65)));put('bd-chat-send',at(BS,3.1));put('bd-toast',function(o){return at(o('nt')==='1'?BM:BN,.25)});put('bd-toast-stack',at(BN,.3,2.1).concat(at(BM,1.2)));
/* 에브리타임 */
put('ev-chat-push',at(N,.5));put('ev-chat-push-open',at(N,.2));put('ev-chat-receive',function(o){return o('m')?at('imessage-receive',.7):at('imessage-receive',.7,1.8)});put('ev-chat-send',function(o,m){return at('imessage-send',m.send||3)});put('ev-chat-list-new',at('imessage-receive',.7));put('ev-chat-note',at(N,.7));put('ev-board-comment',at(N,.7));put('ev-board-like',at('like',.85));put('ev-board-write',function(o,m){return at('success',(o('m')==='s'?.7:m.send||5)+.1)});put('ev-board-comment-send',function(o,m){return at('imessage-send',m.send||3)});put('ev-time-add',at('pop',.72));put('ev-lecture-add',at('pop',1.87));put('ev-asset-like',at('like',.85));
/* 디스코드 (실제 디스코드 소리가 아니라 앱에 있던 소리) */
var DR=function(k,t){return function(o,m){return at(k,m[k==='imessage-send'?'send':'recv']||t)}};put('dc-chat-send',DR('imessage-send',2.85));put('dc-chat-receive',DR(N,2.4));put('dc-chat-mention',at(N,.9));put('dc-dm-chat',at('imessage-send',1.7).concat(at(N,3.5)));put('dc-dm-badge',at(N,.7,1.5,2.2));put('dc-alert-toast dc-asset-toast',at(N,.7));put('dc-asset-message',at(N,.15));put('dc-voice-join',at('call-connect',2.1));put('dc-voice-incoming',[[R,.35,2.5],['call-connect',2.5]]);put('dc-asset-call',[[R,.1,E]]);
/* 위버스 */
put('wv-my-push',at(N,.5));put('wv-my-push-open',at(N,.3));put('wv-dm-receive',at('imessage-receive',.7,1.9));put('wv-dm-send',function(o,m){return at('imessage-send',m.send||3)});put('wv-dm-sub',at('imessage-receive',1.8));put('wv-dm-letter-send',at('success',2.05));put('wv-post-comment',at(N,.7));put('wv-post-comment-send',function(o,m){return at('imessage-send',m.send||3)});put('wv-post-like',at('like',.85));put('wv-post-write',function(o,m){return at('success',(m.send||4)+.1)});put('wv-post-join',at('pop',.85));put('wv-live-heart',at('like',.6,.9,1.15,1.4,1.7));put('wv-shop-cart',at('pop',3.05));put('wv-shop-order',at('success',.25));put('wv-shop-draw',at('success',2.35));put('wv-shop-ticket',at('pop',2.35));
/* 줌 (실제 줌 소리가 아니라 앱에 있던 소리) */
put('zm-meet-enter zm-meet-wait',at('call-connect',1.5));put('zm-meet-chat',at(N,.9,1.6));put('zm-meet-hand',at('pop',.6));put('zm-meet-react',at('pop',1.5));put('zm-chat-recv',at(N,1.5));put('zm-chat-send',at('imessage-send',2.08));put('zm-chat-react',at('pop',1.5));put('zm-chat-group',at(N,.2,1.3,2.4));put('zm-chat-unread',at(N,.5,1.15,1.7));put('zm-alert-toast',at(N,.5));put('zm-asset-toast zm-asset-msg',at(N,.15));put('zm-plan-schedule',at('success',3.05));put('zm-plan-call',function(o){return o('d')?at('call-connect',1.7):[[R,.3,1.7],['call-connect',1.7]]});put('zm-asset-call',function(o){return o('s')?[]:[[R,.1,2.2],['call-connect',2.2]]});
window.SNDMAP=M;
})();
