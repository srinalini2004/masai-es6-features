const extractInfo = people =>
  people.map(({ name, address: { city, street: { name: street } } }) =>
    `${name} lives in ${city} on ${street}`
  );
