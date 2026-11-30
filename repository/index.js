const { DB_PROVIDER } = require('../config');

module.exports =
  DB_PROVIDER === 'mongo'
    ? require('./habitacionRepositoryMongo')
    : require('./habitacionRepositoryJson');
