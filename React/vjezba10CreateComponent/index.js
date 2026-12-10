'use strict';

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

var _reactDomClient = require('react-dom/client');

var _reactDomClient2 = _interopRequireDefault(_reactDomClient);

var _appJsx = require("./app.jsx");

var _appJsx2 = _interopRequireDefault(_appJsx);

_reactDomClient2['default'].createRoot(document.getElementById('root')).render(React.createElement(_appJsx2['default'], null));
