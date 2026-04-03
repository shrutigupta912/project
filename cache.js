const { createClient } =  require('redis');

const client = createClient({
    password: 'xCks7bkEnf18bf8FlctWEfeEa1jkE2fb',
    socket: {
        host: 'redis-14885.c330.asia-south1-1.gce.redns.redis-cloud.com',
        port: 14885
    }

});


client.connect()

module.exports = client