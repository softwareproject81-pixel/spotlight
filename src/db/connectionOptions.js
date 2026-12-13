'use strict';
/**
 * Connection settings shared by the app pool, the session store and the db scripts.
 *
 * MySQL 8.4 (and 8.0) accounts use caching_sha2_password. Its first login after a
 * server restart needs either TLS or the server's RSA public key, and mysql2 3.24+
 * refuses to fetch that key unless allowPublicKeyRetrieval is set, so connections
 * fail with PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED.
 * Decision: the team shares one remote MySQL on Railway (reached through its public TCP
 * proxy, which does not offer TLS), so key retrieval is allowed for every host, local
 * or remote. The trade-off is accepted for this course project.
 */
const config = require('../config');

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);

function isLoopback(host) {
  return LOOPBACK_HOSTS.has(String(host).toLowerCase());
}

function baseConnectionOptions(overrides = {}) {
  const opts = {
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database,
    charset: 'utf8mb4',
    ...overrides,
  };
  opts.allowPublicKeyRetrieval = true;
  return opts;
}

module.exports = { baseConnectionOptions, isLoopback };
