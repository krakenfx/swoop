import React, { PropTypes, Component } from 'react';
import web3 from 'web3';

export default class Balance extends Component {
  static propTypes = {
    address: PropTypes.string.isRequired,
  }

  constructor(props) {
    super(props);
    this.state = { error: null, loading: false, balance: null };
    this._mounted = false;
    this._requestId = 0;
  }

  componentDidMount() {
    this._mounted = true;
    this.fetchBalance(this.props.address);
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.address !== this.props.address) {
      this.fetchBalance(nextProps.address);
    }
  }
  componentWillUnmount() {
    this._mounted = false;
    this._requestId += 1;
  }

  fetchBalance(address) {
    const requestId = ++this._requestId;
    this.setState({ loading: true, error: null, balance: null });

    web3.eth.getBalance(address, (error, balance) => {
      if (!this._mounted || requestId !== this._requestId) {
        return;
      }

      if (error) {
        this.setState({ loading: false, error, balance: null });
        return;
      }

      this.setState({ loading: false, error: null, balance });
    });
  }

  render() {
    if (this.state.loading) {
      return <span className="semi_info">Fetching balance...</span>;
    }

    if (this.state.error) {
      return <span className="semi_info" title={this.state.error.message}>Could not fetch balance</span>;
    }

    if (this.state.balance === null) {
      return <span className="semi_info">Balance unavailable</span>;
    }
    // Convert to ETH and round down.
    const ethBalance = web3.fromWei(web3.toBigNumber(this.state.balance), 'ether').toFixed(2, 1);

    return <span className="semi_info">You have {ethBalance} ETH</span>;
  }


}
