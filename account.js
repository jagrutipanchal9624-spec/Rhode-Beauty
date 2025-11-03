let isLogin = true;
    function toggleForm(){
      const title=document.getElementById("form-title");
      const btn=document.getElementById("submit-btn");
      const toggle=document.querySelector(".toggle");

      if(isLogin){
        title.innerText="Sign Up";
        btn.innerText="Sign Up";
        toggle.innerText="Already have an account? Login";
      }else{
        title.innerText="Login";
        btn.innerText="Login";
        toggle.innerText="Don’t have an account? Sign Up";
      }
      isLogin=!isLogin;
    }

    function togglePassword(){
      const pwd=document.getElementById("password");
      const toggle=document.querySelector(".toggle-password");
      if(pwd.type==="password"){
        pwd.type="text";
        toggle.innerText="Hide";
      }else{
        pwd.type="password";
        toggle.innerText="Show";
      }
    }