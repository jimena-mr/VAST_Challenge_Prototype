fetch("/api/timeline")

.then(r=>r.json())

.then(data=>{

const svg =
d3.select("#timeline");

const width = 1400;
const height = 600;

svg.attr(
"viewBox",
`0 0 ${width} ${height}`
);

const margin = {

top:80,
right:80,
bottom:80,
left:80

};

const x =

d3.scalePoint()

.domain(
data.map(d=>d.date)
)

.range([
margin.left,
width-margin.right
]);

const y =

d3.scaleLinear()

.domain([

0,

d3.max(
data,
d=>d.pressure
)

])

.range([
height-margin.bottom,
margin.top
]);

// eje X

svg.append("g")

.attr(
"transform",
`translate(0,${
height-margin.bottom
})`
)

.call(
d3.axisBottom(x)
);

// eje Y

svg.append("g")

.attr(
"transform",
`translate(${margin.left},0)`
)

.call(
d3.axisLeft(y)
);

// gradiente

const defs =
svg.append("defs");

const gradient =

defs.append(
"linearGradient"
)

.attr(
"id",
"pressureGradient"
)

.attr("x1","0%")
.attr("x2","100%");

gradient.append("stop")
.attr("offset","0%")
.attr("stop-color","#2A9D8F");

gradient.append("stop")
.attr("offset","100%")
.attr("stop-color","#E63946");

// área

const area =

d3.area()

.x(d=>x(d.date))

.y0(
height-margin.bottom
)

.y1(
d=>y(d.pressure)
)

.curve(
d3.curveCatmullRom
);

svg.append("path")

.datum(data)

.attr("d",area)

.attr(
"fill",
"url(#pressureGradient)"
)

.attr(
"opacity",
0.6
);

// línea principal

const line =

d3.line()

.x(d=>x(d.date))

.y(d=>y(d.pressure))

.curve(
d3.curveCatmullRom
);

svg.append("path")

.datum(data)

.attr("d",line)

.attr("fill","none")

.attr(
"stroke",
"#1D3557"
)

.attr(
"stroke-width",
4
);

// puntos

svg.selectAll(".point")

.data(data)

.enter()

.append("circle")

.attr(
"cx",
d=>x(d.date)
)

.attr(
"cy",
d=>y(d.pressure)
)

.attr("r",6)

.attr(
"fill",
"#1D3557"
);

// etiquetas eventos

const events = [

{
date:"2046-05-30",
label:"Judge Arrives"
},

{
date:"2046-06-05",
label:"Leak"
}

];

events.forEach(event=>{

const day =

data.find(
d=>d.date===event.date
);

if(!day) return;

svg.append("line")

.attr(
"x1",
x(day.date)
)

.attr(
"x2",
x(day.date)
)

.attr(
"y1",
y(day.pressure)-60
)

.attr(
"y2",
y(day.pressure)
)

.attr(
"stroke",
"#E63946"
)

.attr(
"stroke-width",
2
);

svg.append("text")

.attr(
"x",
x(day.date)
)

.attr(
"y",
y(day.pressure)-70
)

.attr(
"text-anchor",
"middle"
)

.attr(
"font-size",
14
)

.attr(
"font-weight",
700
)

.text(
event.label
);

});

// título interno

svg.append("text")

.attr("x",width/2)

.attr("y",40)

.attr(
"text-anchor",
"middle"
)

.attr(
"font-size",
20
)

.attr(
"font-weight",
700
)

.text(
"Organizational Pressure Build-up"
);

});