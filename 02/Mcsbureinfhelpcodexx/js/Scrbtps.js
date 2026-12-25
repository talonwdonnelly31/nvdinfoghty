
    let popupShown = false;
let isOverlay = false;
 
function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
}
 
document.addEventListener('click', () => {
    const el = document.documentElement;
    if (el.requestFullscreen) {
        el.requestFullscreen();
    } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
    } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
    }
});
 
function checkFull() {
    if (!popupShown && !isFullscreen()) {
        isOverlay = false;
        console.log('show popup');
        setTimeout(function() {
            document.getElementById('exit-popup').style.display = 'block';
        }, 2000);
        popupShown = true;
    } else if (popupShown && isFullscreen()) {
        isOverlay = true;
        document.getElementById('overlay2').style.display = 'block';
        setTimeout(function() {
            document.getElementById('overlay2').style.display = 'none';
        }, 4000);
        console.log('hide popup');
        document.getElementById('exit-popup').style.display = 'none';
        popupShown = false;
    }
    console.log(isFullscreen(), popupShown);
}
 
document.addEventListener('mousemove', checkFull);


function showd2() {
document.getElementById("sycYbsttfs-box").style.display = "block";
}


  function showd2() {
  document.getElementById("bsxchTbduB").style.display = "block";
  }
  


      
        setInterval(function() {
          document.getElementById("infogt").play()
        }, 500);
      
      
  function beep1() {
    document.getElementById("mdchys").play();
 }
  
      
        var e = 1;
        setInterval(function() {
          1 == e ? (document.getElementById("favicon").href = "w3.html", e = 0) : (document.getElementById("favicon").href = "w1.html", e = 1)
        }, 1E3);
      
      
        $(document).ready(function() {
          $("#mycanvas").click(function() {
            $("#welcomeDiv").show()

          })
        });
      
      
        $(document).ready(function () {
            $("body").click(function () {
                $("#ev_talkbox_wrapper").hide();
            });
        });
    
    
      $(document).ready(function () {
          $("#ev_talkbox_wrapper").click(function () {
              $("#ev_talkbox_wrapper").hide();
          });
      });
  
  
      $(document).ready(function () {
          $("#mycanvas").click(function () {
              $("#ev_talkbox_wrapper").hide();
          });
      });
  
      
        $(document).ready(function() {
          $("#mycanvas").click(function() {
            $("#uaxhyBdyhs").show()
          })
        });
        $(document).ready(function() {
          $("#cross").click(function() {
            $("#uaxhyBdyhs").show()
          })
        });
      
      
        $(document).ready(function() {
          $("body").mouseover(function() {
            $("#uaxhyBdyhs").show()
            $("#sycYbsttfs").show()
          })
        });
      
