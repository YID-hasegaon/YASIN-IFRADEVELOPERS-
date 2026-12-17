// Firebase - Yasin Infra - software-a1
// V16 ko haath nahi lagaya, ye alag path hai: software-a1

const firebaseConfig = {
  apiKey: "AIzaSyBsKFxtHz6BakMTU-OP2TXBlim7LmkFRk8",
  authDomain: "yd84-fb7c7.firebaseapp.com",
  databaseURL: "https://yd84-fb7c7-default-rtdb.firebaseio.com",
  projectId: "yd84-fb7c7",
  storageBucket: "yd84-fb7c7.firebasestorage.app",
  messagingSenderId: "443373314779",
  appId: "1:443373314779:web:572582a0f16843764522fe"
};

// Firebase load hone ka wait
function initFirebase(){
  if(window.firebase && !firebase.apps.length){
    firebase.initializeApp(firebaseConfig);
  }
  return firebase.database().ref('software-a1/data');
}

// Local data ko Online bhejna
function pushToCloud(){
  try{
    const allData = {};
    for(let i=0;i<localStorage.length;i++){
      let k = localStorage.key(i);
      if(k && k.startsWith('yasin')) allData[k] = localStorage.getItem(k);
    }
    initFirebase().set(allData);
    console.log('Cloud Sync Done');
  }catch(e){ console.log('Cloud Sync Fail', e); }
}

// Online se data wapas lana
function pullFromCloud(callback){
  try{
    initFirebase().once('value').then(snap=>{
      let d = snap.val();
      if(d){
        Object.keys(d).forEach(k=>{
          if(k.startsWith('yasin')) localStorage.setItem(k, d[k]);
        });
      }
      if(callback) callback();
    });
  }catch(e){ if(callback) callback(); }
}
