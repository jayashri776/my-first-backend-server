
exports.seed = async function (knex) {
  await knex('students').del();

  await knex('students').insert([
    { name: 'Arun', email: 'arun@gmail.com', age: 20 },
    { name: 'Priya', email: 'priya@gmail.com', age: 21 },
    { name: 'Kumar', email: 'kumar@gmail.com', age: 19 }
  ]);
};
