fetch("/api/judge")

.then(r=>r.json())

.then(data=>{

const svg=d3.select("#radar");

const width=800;
const height=800;

svg.attr("viewBox",`0 0 ${width} ${height}`);

const g=svg.append("g")

.attr("transform",`translate(${width/2},${height/2})`);

const maxAwareness=

d3.max(data,d=>d.awareness);

const radius=280;

const angle=

d3.scaleLinear()

.domain([0,data.length])

.range([0,2*Math.PI]);

const r=

d3.scaleLinear()

.domain([0,maxAwareness])

.range([50,radius]);

for(let i=1;i<=maxAwareness;i++){

g.append("circle")

.attr("r",r(i))

.attr("fill","none")

.attr("stroke","#ddd");

}

const line=d3.lineRadial()

.angle((d,i)=>angle(i))

.radius(d=>r(d.awareness));

g.append("path")

.datum(data)

.attr("d",line)

.attr("fill","rgba(69,123,157,.3)")

.attr("stroke","#457B9D")

.attr("stroke-width",3);

g.selectAll("circle.point")

.data(data)

.enter()

.append("circle")

.attr("cx",(d,i)=>
Math.cos(angle(i)-Math.PI/2)*r(d.awareness)
)

.attr("cy",(d,i)=>
Math.sin(angle(i)-Math.PI/2)*r(d.awareness)
)

.attr("r",6)

.attr("fill","#E63946");

g.append("text")

.attr("y",-330)

.attr("text-anchor","middle")

.style("font-size","22px")

.text("JUDGE");

});