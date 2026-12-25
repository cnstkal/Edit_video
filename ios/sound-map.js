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
window.SNDMAP=M;
})();
