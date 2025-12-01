pipeline {
    agent any

    environment {
        // โหลดค่าจาก credentials / Jenkins env แล้ว map ให้ docker-compose ใช้
        // ห้ามใส่ password จริงลงใน repo
        FRONTEND_PORT      = credentials('FRONTEND_PORT')      ?: '3000'
        MYSQL_DATABASE     = credentials('MYSQL_DATABASE')     ?: 'dit205bymo'
        MYSQL_USER         = credentials('MYSQL_USER')         ?: 'nextapp'
        MYSQL_PASSWORD     = credentials('MYSQL_PASSWORD')     ?: 'example-password'
        MYSQL_ROOT_PASSWORD= credentials('MYSQL_ROOT_PASSWORD')?: 'example-root-password'
        DATABASE_URL       = "mysql://${MYSQL_USER}:${MYSQL_PASSWORD}@db:3306/${MYSQL_DATABASE}"
        NEXTAUTH_SECRET    = credentials('NEXTAUTH_SECRET')    ?: 'please-change-me'
        NEXTAUTH_URL       = "http://localhost:${FRONTEND_PORT}"
        NEXT_PUBLIC_API_URL= "http://localhost:${FRONTEND_PORT}"
    }

    triggers {
        // เลือกอย่างใดอย่างหนึ่ง:
        // 1) pollSCM ดึงโค้ดใหม่ทุก ๆ 5 นาที
        pollSCM('H/5 * * * *')
        // 2) หรือใช้ Git webhook มาที่ Jenkins (ต้องไปตั้งค่าใน Jenkins job + Git server)
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                script {
                    sh 'docker compose -f docker-compose.yml build'
                }
            }
        }

        stage('Deploy') {
            steps {
                script {
                    // ปิดของเดิมแล้วเปิด stack ใหม่ด้วย docker compose
                    sh '''
                    docker compose -f docker-compose.yml down
                    docker compose -f docker-compose.yml up -d
                    '''
                }
            }
        }

        stage('Health Check') {
            steps {
                script {
                    // เช็คว่าเว็บตอบ 200 OK หรือไม่
                    sh """
                    for i in {1..10}; do
                      echo "Health check attempt $i"
                      if curl -fsS http://localhost:${FRONTEND_PORT}/ > /dev/null; then
                        echo "Service is healthy"
                        exit 0
                      fi
                      sleep 5
                    done
                    echo "Health check failed"
                    exit 1
                    """
                }
            }
        }
    }
}


