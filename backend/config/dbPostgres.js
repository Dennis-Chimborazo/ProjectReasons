import { Sequelize } from 'sequelize'
import 'dotenv/config'

export const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres',
    logging: false
  }
)

const connectDB = async () => {
  try {
    await sequelize.authenticate()

    console.log('PostgreSQL connected successfully')
    console.log(`Host: ${process.env.DB_HOST}`)
    console.log(`Database name: ${process.env.DB_DATABASE}`)

    await sequelize.sync()

    console.log('PostgreSQL models synchronized successfully')
  } catch (error) {
    console.error(`Error connecting to PostgreSQL: ${error.message}`)
    process.exit(1)
  }
}

export default connectDB