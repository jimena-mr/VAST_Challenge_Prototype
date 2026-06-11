fetch("/api/agent_daily")

.then(r=>r.json())

.then(data=>{

const svg=d3.select("#pressure");

const width=1200;
const height=650;

svg.attr("viewBox",`0 0 ${width} ${height}`);

const agents=d3.group(data,d=>d.agent);

const x=d3.scaleLinear()

.domain([0,d3.max(data,d=>d.knowledge)+1])

.range([120,1050]);

const y=d3.scaleLinear()

.domain([0,d3.max(data,d=>d.leakage)+1])

.range([600,100]);

svg.append("g")
.attr("transform","translate(0,600)")
.call(d3.axisBottom(x));

svg.append("g")
.attr("transform","translate(120,0)")
.call(d3.axisLeft(y));

svg.append("text")
.attr("x",600)
.attr("y",650)
.text("Knowledge");

svg.append("text")
.attr("transform","rotate(-90)")
.attr("x",-350)
.attr("y",50)
.text("Leakage");

const color=d3.scaleOrdinal()

.domain(Array.from(agents.keys()))

.range(d3.schemeTableau10);

for(const [agent,rows] of agents){

rows.sort((a,b)=>a.date.localeCompare(b.date));

const line=d3.line()

.x(d=>x(d.knowledge))

.y(d=>y(d.leakage));

svg.append("path")

.datum(rows)

.attr("d",line)

.attr("fill","none")

.attr("stroke",color(agent))

.attr("stroke-width",4);

svg.selectAll(`.${agent}`)

.data(rows)

.enter()

.append("circle")

.attr("cx",d=>x(d.knowledge))

.attr("cy",d=>y(d.leakage))

.attr("r",8)

.attr("fill",color(agent));

const last=rows[rows.length-1];

svg.append("text")

.attr("x",x(last.knowledge)+10)

.attr("y",y(last.leakage))

.text(agent)

.style("font-size","14px");
}

});