we gonna craete a attendence system for contract based employee's 

concept below : 
per day have two session 
session 1 - 9am to 1pm 
break - 1pm to 2pm
session 2 - 2pm to 6pm 

tot hr of worming is 8hr and 1 hr is break . tot is 9hr .
whenen ever they log in , the timer should on exaclty 9am onwards and end at 1pm for seesion 1 and again it should start at 2pm and end by 6pm for session 2 .
we have to take their presence of that particular session's (ex for seesion 1- if they logged in at 9:30am and till they r in 1pm , they overall presence is 3.1/2 hr , so we must used in percentage )
and same like for session 2 , we will get some % . after end of 6pm . we will aveage the session 1 and session 2 for the that day overall % of presence 
atomatically check outs at that particular time of session ends . like for ( s1 is 1pm and s2 is 6pm)
one impt concept is the location of that user should be fetched becz we gonna make only the user login button ennable if they inside the selected premisses . 

below is the workflow of the system :

starting itself - login page entering employeeID and Password which was stored in db ,check that and allow them to login

|

after login , they come to this page called checkin page , where they can checkin themselves and after checkin the timer will start of that day a per the concept ive said above .(note: we gonna let them user by checking their employeeid and pass which was already in db stored , just checking and let them in )

|

in checkin page itself there will be a button like view dashboard which will have the overall analytical data of that user like month % , that week analylitics ,that week day wise % . 

|

in check in page itself we will have the apply leave for which day and reason . then apply it . 



thats it about hte flow . we need to implement this with below techstack . 

frontend - react + vite - vscode
backend - java spring boot -intellij
db - mongodb atlas .


now i need from u is like what and all details u need extra . and tell how we can do the employee location and do that stuff . 




const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ role, id, password });
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", role);
      role === "admin" ? navigate("/admin") : navigate("/employee/checkin");
    } catch {
      alert("Invalid login");
    }
  };