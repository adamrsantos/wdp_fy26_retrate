/**
 * side_by_side_bar.js
 *
 * Reads a CSV file and renders two horizontal bar charts side-by-side:
 * - left: stacked openings by industry
 * - right: median wage by industry
 */

function parseCsvLine(line) {
  const fields = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];

    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      fields.push(field);
      field = "";
    } else {
      field += ch;
    }
  }

  fields.push(field);
  return fields;
}

function parseCsv(csvText) {
  const rows = csvText
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map((line) => {
      const cols = parseCsvLine(line);
      return {
        QUARTER_YEAR: (cols[0] || "").trim(),
        pct: parseFloat(cols[1]),
        
      };
    })
    .filter(
      (row) =>
        row.QUARTER_YEAR &&
        !Number.isNaN(row.pct)
    );

  return rows;
}

function initChart(csvText, leftContainerId = "left-chart") {
  const data = parseCsv(csvText);
  const categories = data.map((row) => row.QUARTER_YEAR);
  const labels = data.map((row) => row['pct']);
  Highcharts.chart(leftContainerId, {
    chart: {
      type: "bar",
      height: 500,
    },
    title: {
      text: "2 Quarter Retention Rate",
    },
    xAxis: {
      categories: categories,
      title: {
        text: "Quarter",
      },
      labels: {
        // formatter() {
        //   return categories[this.value] || this.value;
        // },
        step: 1,
      },
    },
    yAxis: {
      type: "linear",
      title: {
        text: null,
      },
      labels: {
        style: {
          fontSize: "11px",
        },
      },
      reversed: false,
    },
    legend: {
      enabled: true,
    },
    plotOptions: {
      bar: {
        stacking: "normal",
        dataLabels: {
          enabled: false,
          
        },
      },
    },
    tooltip: {
      shared: false,
      formatter() {
        const categoryName = this.key;
        return `<b>${this.series.name}</b><br><b>${categoryName}: </b>`+Highcharts.numberFormat(this.y, 0, '.', ',');
      },
    },
    series: [
      {
        name: "Retention Rate",
        color: "#ffbe46",
        data: data.map((row) => row.pct),
        dataLabels: {
          enabled: true,
          align: 'left',
          formatter: function() {
            const label = labels[this.x];
            return '<b>' + label + '%</b>';
          }
        }
      },
      
    ],
    credits: { enabled: false },
  });

 
}

