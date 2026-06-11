fetch("/api/agent_daily")

.then(r=>r.json())

.then(data=>{

const svg =
d3.select("#pressure");

const width=1200;
const height=700;

svg.attr(
"viewBox",
`0 0 ${width} ${height}`
);

const agents =
d3.group(
data,
d=>d.agent
);

const x =
d3.scaleLinear()

.domain([
0,
d3.max(
data,
d=>d.knowledge
)
])

.range([120,1050]);

const y =
d3.scaleLinear()

.domain([
0,
d3.max(
data,
d=>d.leakage
)
])

.range([600,100]);

const color =
d3.scaleOrdinal()

.domain(
Array.from(
agents.keys()
)
)

.range([
"#E63946",
"#457B9D",
"#2A9D8F",
"#F4A261",
"#8D99AE"
]);

for(const [agent,rows] of agents){

    rows.sort(
        (a,b)=>
        a.date.localeCompare(
            b.date
        )
    );

    const line =
    d3.line()

    .x(d=>x(d.knowledge))

    .y(d=>y(d.leakage));

    svg.append("path")

    .datum(rows)

    .attr("d",line)

    .attr(
        "stroke",
        color(agent)
    )

    .attr(
        "stroke-width",
        4
    )

    .attr(
        "fill",
        "none"
    );

    svg.selectAll(
        `.${agent}`
    )

    .data(rows)

    .enter()

    .append("circle")

    .attr(
        "cx",
        d=>x(d.knowledge)
    )

    .attr(
        "cy",
        d=>y(d.leakage)
    )

    .attr("r",7)

    .attr(
        "fill",
        color(agent)
    );
}

});