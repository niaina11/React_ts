import { Component } from 'react';
import Chart from 'react-apexcharts'

type DonutState = {
  options: any;
  series: number[];
  labels: string[];
};

class Donut extends Component<{}, DonutState> {

  constructor(props: {}) {
    super(props);

    this.state = {
      options: {
        Chart: {
            id: "Basic"
        }
      },
      series: [44, 55, 41],
      labels: ['A', 'B', 'C', 'D', 'E']
    }
  }

  render() {

    return (
      <div className="donut">
        <Chart options={this.state.options} series={this.state.series} type="donut" width="180" />
      </div>
    );
  }
}

export default Donut;