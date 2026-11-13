const cds = require('@sap/cds')

module.exports = (req, res, next) => {
  req.user = new cds.User({ id: 'alice', roles: ['nothing'] })
  next()
}