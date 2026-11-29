import app from "./app";
import config from "./config/env";
const main = async () => {
    try {
        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });
    } catch (error) {
        console.error(`Failed to connect server: ${error}`);
    }
};

main();
