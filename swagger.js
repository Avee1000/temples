const swaggerAutogen = require('swagger-autogen')();
const doc = {
    info: {
        title: 'Temple API',
        description: 'Temple API',
    },
    host: 'localhost:8000',
    schemes: ['http'],
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc).then(async () => {
    await import('./index.js')
});
