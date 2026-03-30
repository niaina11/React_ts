import { Component } from "react";
import Chart from "react-apexcharts";

type ChartState = {
    options: {
        chart: {
            id: string;
        };
        xaxis: {
            categories: number[];
        };
    };
    series: {
        name: string;
        data: number[];
    }[];
};

class ChartComponent extends Component<{}, ChartState> {
    constructor(props: {}) {
        super(props);

        this.state = {
            options: {
                chart: {
                    id: "basic-bar"
                },
                xaxis: {
                    categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999]
                }
            },
            series: [
                {
                    name: "series-1",
                    data: [30, 40, 45, 50, 49, 60, 70, 91]
                }
            ]
        };
    }

    render() {
        return (
            <Chart
                options={this.state.options}
                series={this.state.series}
                type="line"
                height={240}
            />
        );
    }
}

export default ChartComponent;