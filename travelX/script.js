/* ================= GLOBAL ================= */

*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:Arial,sans-serif;
}

html{
  scroll-behavior:smooth;
}

body{
  background:#f4f7fb;
  color:#222;
  overflow-x:hidden;
}

/* ================= NAVBAR ================= */

nav{
  width:100%;
  background:rgba(0,137,123,0.75);
  backdrop-filter:blur(15px);
  color:white;
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:18px 8%;
  position:sticky;
  top:0;
  z-index:1000;
  box-shadow:0 2px 15px rgba(0,0,0,0.2);
}

nav h1{
  font-size:32px;
  font-weight:bold;
}

nav ul{
  display:flex;
  list-style:none;
  gap:25px;
}

nav ul li a{
  text-decoration:none;
  color:white;
  font-size:18px;
  transition:0.3s;
}

nav ul li a:hover{
  color:#ffd54f;
}

#searchInput{
  padding:10px 18px;
  border:none;
  outline:none;
  border-radius:30px;
  width:220px;
  font-size:15px;
}

/* ================= HERO SECTION ================= */

.hero{
  position:relative;
  height:100vh;
  overflow:hidden;
  display:flex;
  justify-content:center;
  align-items:center;
  text-align:center;
  color:white;
}

.slide{
  position:absolute;
  width:100%;
  height:100%;
  background-size:cover;
  background-position:center;
  opacity:0;
  transition:1s ease-in-out;
}

.slide.active{
  opacity:1;
}

/* ================= SLIDES ================= */

.slide:nth-child(1){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop');
}

.slide:nth-child(2){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop');
}

.slide:nth-child(3){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1600&auto=format&fit=crop');
}

.slide:nth-child(4){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop');
}

.slide:nth-child(5){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1600&auto=format&fit=crop');
}

.slide:nth-child(6){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600&auto=format&fit=crop');
}

.slide:nth-child(7){
  background-image:
  linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
  url('https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1600&auto=format&fit=crop');
}

/* ================= HERO CONTENT ================= */

.hero-content{
  position:relative;
  z-index:2;
  padding:20px;
}

.hero-content h2{
  font-size:70px;
  margin-bottom:20px;
  animation:fadeDown 1.2s ease;
}

.hero-content p{
  font-size:24px;
  max-width:750px;
  margin:auto;
  margin-bottom:30px;
  line-height:1.6;
  animation:fadeUp 1.4s ease;
}

/* ================= ANIMATIONS ================= */

@keyframes fadeDown{
  from{
    opacity:0;
    transform:translateY(-40px);
  }
  to{
    opacity:1;
    transform:translateY(0);
  }
}

@keyframes fadeUp{
  from{
    opacity:0;
    transform:translateY(40px);
  }
  to{
    opacity:1;
    transform:translateY(0);
  }
}

@keyframes popup{
  from{
    transform:scale(0.7);
    opacity:0;
  }
  to{
    transform:scale(1);
    opacity:1;
  }
}

/* ================= BUTTONS ================= */

.btn{
  background:#ffd54f;
  color:black;
  padding:15px 35px;
  border:none;
  border-radius:30px;
  font-size:18px;
  cursor:pointer;
  transition:0.3s;
  font-weight:bold;
}

.btn:hover{
  background:#ffca28;
  transform:scale(1.05);
}

.service-btn{
  margin-top:20px;
}

/* ================= BOOKING POPUP ================= */

.booking-popup{
  position:fixed;
  top:0;
  left:0;
  width:100%;
  height:100%;
  background:rgba(0,0,0,0.7);
  display:none;
  justify-content:center;
  align-items:center;
  z-index:2000;
}

.booking-box{
  background:white;
  width:90%;
  max-width:550px;
  padding:40px;
  border-radius:20px;
  position:relative;
  animation:popup 0.4s ease;
  max-height:90vh;
  overflow-y:auto;
}

.booking-box h2{
  text-align:center;
  margin-bottom:25px;
  color:#00897b;
}

.booking-box form{
  display:flex;
  flex-direction:column;
  gap:18px;
}

.booking-box input{
  padding:14px;
  border:1px solid #ccc;
  border-radius:10px;
  font-size:16px;
  outline:none;
}

.submit-btn{
  background:#00897b;
  color:white;
  border:none;
  padding:15px;
  border-radius:10px;
  font-size:18px;
  cursor:pointer;
  transition:0.3s;
}

.submit-btn:hover{
  background:#00695c;
}

.close-btn{
  position:absolute;
  top:15px;
  right:20px;
  font-size:22px;
  cursor:pointer;
}

/* ================= DESTINATIONS ================= */

.destinations{
  padding:80px 8%;
  text-align:center;
  background:white;
}

.section-title{
  font-size:45px;
  margin-bottom:50px;
  color:#00897b;
}

.destination-container{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
  gap:30px;
}

.destination-card{
  background:#f4f7fb;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 5px 15px rgba(0,0,0,0.1);
  transition:0.4s;
  transform-style:preserve-3d;
  opacity:0;
  transform:translateY(50px);
}

.destination-card:hover{
  transform:
  perspective(1000px)
  rotateY(6deg)
  rotateX(6deg)
  scale(1.03);

  box-shadow:0 20px 40px rgba(0,0,0,0.25);
}

.destination-card img{
  width:100%;
  height:220px;
  object-fit:cover;
}

.destination-card .content{
  padding:20px;
}

.destination-card h3{
  margin-bottom:10px;
  color:#00897b;
}

.show{
  opacity:1 !important;
  transform:translateY(0) !important;
}

/* ================= SERVICES ================= */

.services{
  padding:80px 8%;
  background:#e0f2f1;
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
  gap:30px;
}

.service-card{
  background:white;
  padding:35px;
  border-radius:20px;
  text-align:center;
  box-shadow:0 5px 15px rgba(0,0,0,0.1);
  opacity:0;
  transform:translateY(50px);
  transition:1s;
}

.service-card h3{
  margin-bottom:15px;
  color:#00897b;
}

/* ================= CONTACT ================= */

.contact{
  padding:80px 8%;
  background:#00897b;
  color:white;
  text-align:center;
}

.contact-text{
  margin-bottom:30px;
  font-size:20px;
}

.contact-box{
  max-width:1100px;
  margin:auto;
  background:rgba(255,255,255,0.12);
  padding:25px;
  border-radius:15px;
  font-size:18px;
  line-height:1.8;
  backdrop-filter:blur(10px);
}

/* ================= FOOTER ================= */

footer{
  background:black;
  color:white;
  text-align:center;
  padding:20px;
}

/* ================= CURSOR GLOW ================= */

.cursor-glow{
  position:fixed;
  width:250px;
  height:250px;
  border-radius:50%;
  background:
  radial-gradient(circle,
  rgba(255,213,79,0.35),
  transparent 70%);
  pointer-events:none;
  transform:translate(-50%,-50%);
  z-index:9999;
  mix-blend-mode:screen;
}

/* ================= TOP BUTTON ================= */

#topBtn{
  position:fixed;
  right:25px;
  bottom:25px;
  width:55px;
  height:55px;
  border:none;
  border-radius:50%;
  background:#ffd54f;
  color:black;
  font-size:22px;
  cursor:pointer;
  display:none;
  z-index:999;
  box-shadow:0 5px 15px rgba(0,0,0,0.3);
}

#topBtn:hover{
  transform:scale(1.1);
}

/* ================= CHATBOT ================= */

.chatbot-btn{
  position:fixed;
  bottom:95px;
  right:25px;
  width:65px;
  height:65px;
  border-radius:50%;
  background:#00897b;
  color:white;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:30px;
  cursor:pointer;
  z-index:999;
  box-shadow:0 5px 15px rgba(0,0,0,0.3);
}

.chatbox{
  position:fixed;
  right:25px;
  bottom:170px;
  width:320px;
  background:white;
  border-radius:20px;
  overflow:hidden;
  display:none;
  z-index:1000;
  box-shadow:0 10px 30px rgba(0,0,0,0.3);
}

.chat-header{
  background:#00897b;
  color:white;
  padding:15px;
  font-weight:bold;
}

.chat-body{
  height:250px;
  padding:15px;
  overflow-y:auto;
  background:#f5f5f5;
}

.chat-input-box{
  display:flex;
}

.chat-input-box input{
  flex:1;
  border:none;
  padding:12px;
  outline:none;
}

.chat-input-box button{
  border:none;
  background:#ffd54f;
  padding:12px 18px;
  cursor:pointer;
  font-weight:bold;
}

/* ================= RESPONSIVE ================= */

@media(max-width:768px){

  nav{
    flex-direction:column;
    gap:15px;
  }

  nav ul{
    flex-wrap:wrap;
    justify-content:center;
  }

  .hero-content h2{
    font-size:45px;
  }

  .hero-content p{
    font-size:18px;
  }

  .destination-container{
    grid-template-columns:1fr;
  }

  .chatbox{
    width:90%;
    right:5%;
  }

}