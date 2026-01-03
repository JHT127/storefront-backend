'use strict';

var dbm;
var type;
var seed;

exports.setup = function(options, seedLink) {
  dbm = options.dbmigrate;
  type = dbm.dataType;
  seed = seedLink;
};

exports.up = function(db) {
  return db.createTable('products', {
    id: { 
      type: 'int', 
      primaryKey: true, 
      autoIncrement: true,
      notNull: true 
    },
    name: { 
      type: 'string', 
      length: 255, 
      notNull: true 
    },
    price: { 
      type: 'decimal', 
      notNull: true 
    },
    category: { 
      type: 'string', 
      length: 100 
    },
    description: { 
      type: 'text' 
    },
    created_at: { 
      type: 'timestamp', 
      defaultValue: new String('now()'),
      notNull: true 
    },
    updated_at: { 
      type: 'timestamp', 
      defaultValue: new String('now()'),
      notNull: true 
    }
  });
};

exports.down = function(db) {
  return db.dropTable('products');
};

exports._meta = {
  "version": 1
};