document.addEventListener ('DOMContentLoaded' , function(){ 
const lamp = document.getElementById('lamp');
const onbutton = document.getElementById('onbutton');
const offbutton = document.getElementById('offbutton');
const clickbtn = document.getElementById('clickbtn')

onbutton.addEventListener('click', function() {
	
    clickbtn.currenttime= 0;
    clickbtn.play();
    lamp.src = 'onbulb.jpg';
    
});
 
offbutton.addEventListener('click', function() {
    clickbtn.currenttime= 0;
    clickbtn.play();
     lamp.src='offbulb.jpg';
});


});