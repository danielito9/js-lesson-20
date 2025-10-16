import { Card, Button } from "antd";
import cls from "./Task.module.scss";

export const Task = ({ task, getRandomImg, handlClick }) => {
  const a = getRandomImg();

  return (
    <Card
      hoverable
      className={cls.task}
      cover={<img src={a} alt={task.title} className={cls.img} />}
      title={task.title}
    >
      <Button
        type="primary"
        block
        onClick={() => handlClick(task)}
      >
        Buy now
      </Button>
    </Card>
  );
};
