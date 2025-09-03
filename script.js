var points =[40, 100,1,5,25,10];
document.getElementById("result").innerHTML=points;
function ascending()
{
    points.sort(function(a,b){return a-b});
    document.getElementById("result").innerHTML=
    points;
}
function descending()
    {
        points.sort(function (a, b) { return b- a});
        document.getElementById("result").innerHTML =
            points;
    }
    var marks=[4,10,1,5,2];
    function mul(n)
    {
        return n*10;
    }
    var newarray = marks.map(mul);
    document.getElementById("mapanswer").innerHTML=newarray;
var x=10,y=20;
var sum=eval("x+y");
document.getElementById("ans").innerHTML=sum;   
