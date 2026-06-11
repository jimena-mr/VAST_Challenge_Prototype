fetch("/api/agent_totals")

.then(r=>r.json())

.then(data=>{

const svg=d3.select("#river");

const width=1200;
const height=700;

svg.attr("viewBox",`0 0 ${width} ${height}`);

const nodes=[];
const links=[];

data.forEach(d=>{

nodes.push({name:d.agent});

});

nodes.push({name:"Leakage"});

data.forEach(d=>{

links.push({

source:d.agent,

target:"Leakage",

value:d.leakage

});

});

const sankey=d3.sankey()

.nodeId(d=>d.name)

.nodeWidth(25)

.nodePadding(40)

.extent([[100,50],[1100,650]]);

const graph=sankey({

nodes:nodes.map(d=>({...d})),

links:links.map(d=>({...d}))

});

svg.append("g")

.selectAll("path")

.data(graph.links)

.enter()

.append("path")

.attr("d",d3.sankeyLinkHorizontal())

.attr("stroke","#E63946")

.attr("stroke-opacity",0.5)

.attr("fill","none")

.attr("stroke-width",d=>d.width);

svg.append("g")

.selectAll("rect")

.data(graph.nodes)

.enter()

.append("rect")

.attr("x",d=>d.x0)

.attr("y",d=>d.y0)

.attr("width",d=>d.x1-d.x0)

.attr("height",d=>d.y1-d.y0)

.attr("fill","#457B9D");

svg.append("g")

.selectAll("text")

.data(graph.nodes)

.enter()

.append("text")

.attr("x",d=>d.x0-10)

.attr("y",d=>(d.y0+d.y1)/2)

.attr("text-anchor","end")

.text(d=>d.name);

});